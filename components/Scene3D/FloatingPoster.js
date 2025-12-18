"use client";
import { useRef, useState, useEffect, useMemo } from "react";
import { Text, Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { easing } from "maath";
import { useRouter } from "next/navigation";

export default function FloatingPoster({ movie, initialPosition, searchTerms, hoveredId, setHoveredId, ...props }) {
    const ref = useRef();
    const router = useRouter();
    const [texture, setTexture] = useState(null);
    const [error, setError] = useState(false);

    // Is this card currently hovered by the user?
    const isHovered = hoveredId === movie.id;
    // Is Any card hovered?
    const isSomeHovered = hoveredId !== null;

    // Semantic Matching Logic
    const isMatch = useMemo(() => {
        if (!searchTerms) return false;
        const terms = searchTerms.toLowerCase().split(" ").filter(t => t.length > 2);
        if (terms.length === 0) return false;

        const vibe = (movie.vibes || "").toLowerCase();
        const title = movie.title.toLowerCase();
        return terms.some(term => title.includes(term) || vibe.includes(term));
    }, [searchTerms, movie]);

    useEffect(() => {
        const loader = new THREE.TextureLoader();
        loader.crossOrigin = "anonymous";

        loader.load(
            movie.image,
            (tex) => {
                tex.colorSpace = THREE.SRGBColorSpace;
                setTexture(tex);
            },
            undefined,
            (err) => {
                console.warn(`Failed to load texture for ${movie.title}`, err);
                setError(true);
            }
        );
    }, [movie.image, movie.title]);

    useFrame((state, delta) => {
        if (!ref.current) return;

        // --- 1. MAGNET PHYSICS ---
        let targetPos = new THREE.Vector3(...initialPosition);

        if (searchTerms) {
            if (isMatch) {
                // MAGNET: Pull to center
                // Add MORE random jitter to prevent Z-fighting "pixel glitch"
                // Spread X/Y wider, and stagger Z depth significantly
                targetPos.set(
                    (Math.random() - 0.5) * 6,     // Wider X spread (-3 to 3)
                    (Math.random() - 0.5) * 3,     // Moderate Y spread
                    2 + (Math.random() * 1.5)      // Stagger Z (2.0 to 3.5) so they layer, don't clip
                );
            } else {
                // REPEL: Push to background
                targetPos.z = -15; // Push far back
                targetPos.y *= 2; // Spread out
            }
        }

        // Apply Position Physics
        // We float up/down a bit always
        const floatY = Math.sin(state.clock.elapsedTime + movie.id.length) * 0.1;

        easing.damp3(
            ref.current.position,
            [targetPos.x, targetPos.y + floatY, targetPos.z],
            isMatch ? 0.8 : 1.2, // Slightly smoother transition for match to avoid "snap" collision
            delta
        );

        // --- 2. FOCUS STATE (Spotlight) ---
        // Scale
        const targetScale = isHovered ? 1.3 : (isSomeHovered && !isMatch ? 0.8 : 1);
        easing.damp3(ref.current.scale, targetScale, 0.2, delta);

        // Rotation (Tilt to mouse if hovered)
        if (isHovered) {
            // Look at mouse slightly
            easing.dampE(ref.current.rotation, [state.pointer.y * 0.5, -state.pointer.x * 0.5, 0], 0.2, delta);
        } else {
            // Reset rotation
            easing.dampE(ref.current.rotation, [0, 0, 0], 0.5, delta);
        }

        // Opacity / Dimming (Material Color)
        // Only apply if we have a texture (normal mode). 
        // If error/loading, let the fallback material handle the color.
        if (ref.current.material && texture) {
            // If something is hovered but it's not me, go dark.
            // If I am matched search, stay bright.
            let brightness = 1;
            if (isSomeHovered && !isHovered) brightness = 0.3;
            if (searchTerms && !isMatch) brightness = 0.1;

            const targetColor = new THREE.Color(brightness, brightness, brightness);
            // Mix with gold if match
            if (isMatch) targetColor.add(new THREE.Color(0.2, 0.1, 0));

            easing.dampC(ref.current.material.color, targetColor, 0.2, delta);
        }
    });

    const handleClick = (e) => {
        e.stopPropagation();
        // The "Jump"
        router.push(`/watch/${movie.videoId || movie.id}`);
    };

    return (
        <group {...props}>
            <mesh
                ref={ref}
                onPointerOver={(e) => {
                    e.stopPropagation();
                    setHoveredId(movie.id);
                    document.body.style.cursor = 'pointer';
                }}
                onPointerOut={(e) => {
                    setHoveredId(null);
                    document.body.style.cursor = 'auto';
                }}
                onClick={handleClick}
            >
                <planeGeometry args={[1.5, 2.25]} />
                {texture ? (
                    <meshStandardMaterial
                        map={texture}
                        transparent
                        side={THREE.DoubleSide}
                        roughness={0.4}
                        metalness={0.1}
                    />
                ) : (
                    <meshStandardMaterial
                        color={error ? "#333" : "#111"}
                        side={THREE.DoubleSide}
                        roughness={0.8}
                    />
                )}
            </mesh>

            {/* Billboard Text - Only show if hovered OR matched */}
            {(isHovered || isMatch) && (
                <Billboard
                    position={[0, -1.5, 0.1]}
                    follow={true}
                    lockX={false}
                    lockY={false}
                    lockZ={false}
                >
                    <Text
                        fontSize={0.2}
                        anchorX="center"
                        anchorY="top"
                        maxWidth={2}
                        outlineWidth={0.01}
                        outlineColor="black"
                    >
                        {movie.title}
                        {/* Scanning Color Effect handled by material prop if we could,
                            but Text component color prop is easiest.
                            Let's pulse it manually via key or just let it be stable for legibility.
                            Actually, let's make it 'Cyan' if scanning/matched to look like data. */}
                        <meshBasicMaterial attach="material" color={isMatch ? "#00ffff" : "white"} />
                    </Text>
                    {isMatch && (
                        <Text
                            position={[0, -0.25, 0]}
                            fontSize={0.1}
                            color="#46d369"
                            anchorX="center"
                            anchorY="top"
                        >
                            98% MATCH
                        </Text>
                    )}
                </Billboard>
            )}
        </group>
    );
}
