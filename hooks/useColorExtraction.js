"use client";
import ColorThief from "colorthief";
import { useCallback } from "react";

export function useColorExtraction() {
    const extractColor = useCallback((imgRef, onColorsExtracted) => {
        try {
            if (!imgRef.current) return;
            const colorThief = new ColorThief();
            // Ensure image is loaded
            if (imgRef.current.complete) {
                const color = colorThief.getColor(imgRef.current);
                const palette = colorThief.getPalette(imgRef.current, 3);

                // Update CSS variables globally
                const root = document.documentElement;

                // Helper to convert rgb array to string
                const rgbToVal = (c) => `${c[0]}, ${c[1]}, ${c[2]}`;
                const rgbToHex = (c) => "#" + ((1 << 24) + (c[0] << 16) + (c[1] << 8) + c[2]).toString(16).slice(1);

                root.style.setProperty('--primary', `rgb(${rgbToVal(palette[0])})`);
                root.style.setProperty('--glow-color', `rgb(${rgbToVal(palette[1])})`);
                root.style.setProperty('--accent', `rgb(${rgbToVal(palette[2])})`);

                if (onColorsExtracted) {
                    onColorsExtracted({
                        primary: rgbToHex(palette[0]),
                        secondary: rgbToHex(palette[1]),
                        accent: rgbToHex(palette[2])
                    });
                }
            }
        } catch (e) {
            console.error("Color extraction failed", e);
        }
    }, []);

    const resetTheme = useCallback(() => {
        const root = document.documentElement;
        root.style.setProperty('--primary', '#e50914');
        root.style.setProperty('--glow-color', '#e50914');
        root.style.setProperty('--accent', '#ffffff');
    }, []);

    return { extractColor, resetTheme };
}
