"use client";
import { FixedSizeList as List } from 'react-window';
import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import styles from './ContentRow.module.css';

// Wrapper to adapt MovieCard for react-window
const RowItem = ({ index, style, data }) => {
    const movie = data[index];
    return (
        <div style={{ ...style, width: style.width - 10 }}>
            <MovieCard {...movie} />
        </div>
    );
};

export default function VirtualizedRow({ title, movies }) {
    const [width, setWidth] = useState(1000);

    useEffect(() => {
        setWidth(window.innerWidth);
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className={styles.row}>
            <h2 className={styles.title}>{title} (Virtualized: {movies.length} items)</h2>
            <div style={{ position: 'relative', height: '170px' }}>
                <List
                    height={170}
                    itemCount={movies.length}
                    itemSize={260} // Width of one card + margin
                    layout="horizontal"
                    width={width}
                    itemData={movies}
                    style={{ overflowY: 'hidden' }}
                    className="hide-scrollbar"
                >
                    {RowItem}
                </List>
            </div>
        </div>
    );
}
