"use client";
import { useEffect, useRef, useState } from "react";
import { useTelemetry } from "@/hooks/useTelemetry";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler
);

const MAX_POINTS = 30;

export default function TelemetryOverlay() {
    const [isVisible, setIsVisible] = useState(false);
    const metrics = useTelemetry();
    const [history, setHistory] = useState([]);

    // Toggle with keyboard shortcut 'Ctrl + Shift + S'
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'S') {
                setIsVisible(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        setHistory(prev => {
            const newHistory = [...prev, metrics.fps];
            if (newHistory.length > MAX_POINTS) return newHistory.slice(1);
            return newHistory;
        });
    }, [metrics.fps]);

    if (!isVisible) return null;

    const data = {
        labels: Array(history.length).fill(""),
        datasets: [
            {
                label: "FPS",
                data: history,
                borderColor: "#46d369",
                backgroundColor: "rgba(70, 211, 105, 0.2)",
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { min: 0, max: 70, grid: { color: "#333" } },
            x: { display: false }
        },
        animation: false
    };

    return (
        <div style={{
            position: 'fixed',
            top: '10px',
            right: '10px',
            width: '320px',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '15px',
            zIndex: 9999,
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#46d369'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <strong style={{ color: '#fff' }}>STATS FOR NERDS</strong>
                <span style={{ color: '#666' }}>[Ctrl+Shift+S]</span>
            </div>

            <div style={{ marginBottom: '15px' }}>
                <div>Viewport: {typeof window !== 'undefined' && `${window.innerWidth}x${window.innerHeight}`}</div>
                <div>Buffer Health: {metrics.bufferHealth}%</div>
                <div>Bandwidth: {(metrics.bandwidth / 1000).toFixed(2)} Mbps</div>
                <div>Dropped Frames: {metrics.droppedFrames}</div>
                <div>Memory: {metrics.memoryUsage || 'N/A'} MB</div>
            </div>

            <div style={{ height: '100px', width: '100%' }}>
                <Line data={data} options={options} />
            </div>
        </div>
    );
}
