"use client";
import styles from "./ContentRow.module.css";
import MovieCard from "./MovieCard";
import { useRef, useState } from "react";

export default function ContentRow({ title, movies }) {
    const rowRef = useRef(null);
    const [isMoved, setIsMoved] = useState(false);

    const handleClick = (direction) => {
        setIsMoved(true);
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo =
                direction === "left"
                    ? scrollLeft - clientWidth / 2
                    : scrollLeft + clientWidth / 2;

            rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <div className={styles.row}>
            <h2 className={styles.title}>{title}</h2>
            <div className={styles.group}>
                <button
                    className={`${styles.handle} ${styles.handleLeft} ${!isMoved && styles.hidden}`}
                    onClick={() => handleClick("left")}
                >
                    <svg viewBox="0 0 24 24" className={styles.icon}><path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
                </button>

                <div className={`${styles.slider} hide-scrollbar`} ref={rowRef}>
                    {movies.map((movie, index) => (
                        <MovieCard key={index} title={movie.title} image={movie.image} />
                    ))}
                </div>

                <button
                    className={`${styles.handle} ${styles.handleRight}`}
                    onClick={() => handleClick("right")}
                >
                    <svg viewBox="0 0 24 24" className={styles.icon}><path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
                </button>
            </div>
        </div>
    );
}
