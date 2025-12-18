"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, Stars, Float } from "@react-three/drei";
import { Suspense, useState } from "react";
import FloatingPoster from "./FloatingPoster";
import CameraRig from "./CameraRig";

export default function Experience({ movies, searchTerms = "" }) {
    // Global state for "Spotlight" system
    // We use a simple prop-drilled state for this demo. For larger apps, use Zustand.
    const [hoveredId, setHoveredId] = useState(null);

    return (
        <Canvas camera={{ position: [0, 0, 15], fov: 35 }}>
            <color attach="background" args={['#050505']} />

            {/* Visual Atmosphere */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <fog attach="fog" args={['#050505', 10, 30]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />

            {/* The Data Cloud */}
            <Suspense fallback={null}>
                <group position={[0, -1, 0]}>
                    {movies.map((movie, i) => {
                        // Calculate initial "scatter" position
                        // With fewer movies (9-10), we pull them closer for a tighter "Gallery" feel
                        const radius = 3.5;
                        const y = (i / movies.length) * 6 - 3; // Tighter vertical spread
                        const angle = (i / movies.length) * Math.PI * 2; // Full circle
                        const initialX = Math.sin(angle) * radius;
                        const initialZ = Math.cos(angle) * radius;

                        return (
                            <FloatingPoster
                                key={movie.id}
                                movie={movie}
                                initialPosition={[initialX, y, initialZ - 5]}
                                searchTerms={searchTerms}
                                hoveredId={hoveredId}
                                setHoveredId={setHoveredId}
                            />
                        );
                    })}
                </group>
            </Suspense>

            <CameraRig />
        </Canvas>
    );
}
