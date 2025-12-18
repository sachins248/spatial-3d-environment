"use client";
import styles from "./MovieCard.module.css";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useColorExtraction } from "../hooks/useColorExtraction";

export default function MovieCard({ title, image, id = 'test' }) {
    const videoId = id || title.replace(/\s+/g, '-').toLowerCase();
    const imgRef = useRef(null);
    const { extractColor, resetTheme } = useColorExtraction();
    const [palette, setPalette] = useState(null);

    const handleMouseEnter = () => {
        extractColor(imgRef, (colors) => setPalette(colors));
    };

    return (
        <div
            className={styles.cardContainer}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={() => {
                resetTheme();
                setPalette(null);
            }}
        >
            <Link href={`/watch/${videoId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.card}>
                    <div className={styles.imageWrapper}>
                        <Image
                            ref={imgRef}
                            src={image}
                            alt={title}
                            fill
                            className={styles.cardImage}
                            onLoad={() => { }} // Ensure ref is ready
                        />
                    </div>
                    <div className={styles.content}>
                        <h4 className={styles.title}>{title}</h4>
                        <div className={styles.meta}>
                            <span className={styles.match}>98% Match</span>
                            <span className={styles.rating}>TV-MA</span>
                            <span className={styles.duration}>2h 15m</span>
                        </div>
                        <div className={styles.genres}>
                            <span>Sci-Fi</span>
                            <span>•</span>
                            <span>Action</span>
                        </div>

                        {palette && (
                            <div className={styles.palette}>
                                <div className={styles.swatch} style={{ backgroundColor: palette.primary }} data-hex={palette.primary}></div>
                                <div className={styles.swatch} style={{ backgroundColor: palette.secondary }} data-hex={palette.secondary}></div>
                                <div className={styles.swatch} style={{ backgroundColor: palette.accent }} data-hex={palette.accent}></div>
                            </div>
                        )}
                    </div>
                </div>
            </Link>
        </div>
    );
}
