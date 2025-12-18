"use client";
import { useState } from "react";
import Search from "../Search";
import Experience from "./Experience";

export default function SpatialMatrix({ initialMovies }) {
    const [filter, setFilter] = useState("");

    // client-side "AI" semantic matching
    // In a real app, this would be a vector search API call
    // We no longer filter the array itself, because we want the non-matches to exist in the background.
    // We pass the filter string to the 3D world so individual cards can decide their physics.

    return (
        <div style={{ width: '100vw', height: '100vh', background: 'black', position: 'relative' }}>
            {/* 3D World receiving the raw data + the intent */}
            <Experience movies={initialMovies} searchTerms={filter} />

            {/* UI Overlay */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 10, pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto' }}>
                    <Search onSearch={setFilter} />
                </div>
            </div>
        </div>
    );
}
