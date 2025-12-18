"use client";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";

export default function CameraRig() {
    useFrame((state, delta) => {
        // Subtle mouse parallax
        easing.damp3(
            state.camera.position,
            [
                state.pointer.x * 2, // Move horizontally based on mouse
                state.pointer.y * 2, // Move vertically based on mouse
                15 // Base Z depth
            ],
            0.5,
            delta
        );

        state.camera.lookAt(0, 0, 0);
    });
    return null;
}
