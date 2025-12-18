"use client";
import { useState, useEffect, useRef } from 'react';

export function useTelemetry() {
    const [metrics, setMetrics] = useState({
        fps: 60,
        bufferHealth: 100,
        bandwidth: 5000,
        droppedFrames: 0,
        memoryUsage: 0
    });

    const frameRef = useRef(0);
    const lastTimeRef = useRef(performance.now());

    useEffect(() => {
        let animationFrameId;

        const measure = (time) => {
            frameRef.current++;
            const delta = time - lastTimeRef.current;

            if (delta >= 1000) {
                // One second has passed
                const fps = Math.round((frameRef.current * 1000) / delta);

                // Simulate fluctuating network/buffer conditions
                const randomFluctuation = (Math.random() - 0.5) * 500;
                const newBandwidth = Math.max(1000, Math.min(15000, 5000 + randomFluctuation));

                // Simulate heavy DOM stress impacting FPS occasionally
                const memory = window.performance?.memory?.usedJSHeapSize
                    ? Math.round(window.performance.memory.usedJSHeapSize / 1024 / 1024)
                    : 0;

                setMetrics(prev => ({
                    fps,
                    bufferHealth: Math.min(100, Math.max(20, prev.bufferHealth + (Math.random() > 0.6 ? 5 : -2))),
                    bandwidth: Math.round(newBandwidth),
                    droppedFrames: prev.droppedFrames + (fps < 55 ? (60 - fps) : 0),
                    memoryUsage: memory
                }));

                frameRef.current = 0;
                lastTimeRef.current = time;
            }

            animationFrameId = requestAnimationFrame(measure);
        };

        animationFrameId = requestAnimationFrame(measure);

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return metrics;
}
