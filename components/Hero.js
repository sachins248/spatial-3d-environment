"use client";
import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ title, description, imagePath, id }) {
    return (
        <header className={styles.hero}>
            <div className={styles.backdrop}>
                <Image
                    src={imagePath}
                    alt="Hero Background"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                    className={styles.image}
                />
                <div className={styles.gradientOverlay}></div>
            </div>

            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.description}>{description}</p>
                <div className={styles.actions}>
                    <Link href={`/watch/${id || '#'}`} className={`${styles.btn} ${styles.btnPrimary}`}>
                        <svg viewBox="0 0 24 24" fill="currentColor" className={styles.icon}>
                            <path d="M4 2.69127C4 1.93067 4.81547 1.44851 5.48192 1.81506L22.4069 11.1238C23.0977 11.5037 23.0977 12.4963 22.4069 12.8762L5.48192 22.1849C4.81546 22.5515 4 22.0693 4 21.3087V2.69127Z" />
                        </svg>
                        Play
                    </Link>
                    <button className={`${styles.btn} ${styles.btnSecondary}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.icon}>
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 16V12" />
                            <path d="M12 8H12.01" />
                        </svg>
                        More Info
                    </button>
                </div>
            </div>
        </header>
    );
}
