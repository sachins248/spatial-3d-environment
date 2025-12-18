import { getMovieById } from '@/lib/db';
import Link from 'next/link';

export default async function WatchPage({ params }) {
    const { id } = params;
    const movie = await getMovieById(id);
    // Fallback if not found or no videoId, use a default sci-fi trailer
    const videoId = movie?.videoId || "RjWu7SkYZZM";

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: 'black',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <nav style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '2rem',
                zIndex: 100,
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)'
            }}>
                <Link
                    href="/"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        textDecoration: 'none'
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back to Browse
                </Link>
            </nav>

            <div style={{ width: '100%', height: '100%' }}>
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1&origin=http://localhost:3000`}
                    title="Movie Player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ border: 'none' }}
                ></iframe>
            </div>
        </div>
    );
}
