import React, { useEffect, useState } from 'react';
import cursorSvg from '../assets/cursor.svg'; // Import as image source if configured, or use inline SVG

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);

    useEffect(() => {
        const updateCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // Check if hovering over clickable element
            const target = e.target;
            setIsPointer(
                window.getComputedStyle(target).cursor === 'pointer' ||
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a')
            );
        };

        window.addEventListener('mousemove', updateCursor);
        return () => window.removeEventListener('mousemove', updateCursor);
    }, []);

    return (
        <div
            className="fixed top-0 left-0 pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        >
            <div
                className={`rounded-full bg-pink-400 opacity-60 blur-md transition-all duration-300 ease-out ${isPointer ? 'w-16 h-16 bg-pink-500 opacity-40' : 'w-8 h-8'}`}
            />
        </div>
    );
};

export default CustomCursor;
