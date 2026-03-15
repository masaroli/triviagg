"use client";

import React from 'react';
import styles from './styles.module.css';

interface KeyboardProps {
    onKeyPress?: (key: string) => void;
}

const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress }) => {
    return (
        <div className={styles.container}>
            <svg
                className={styles.svgKeyboard}
                viewBox="0 0 321.73 98.15"
                xmlns="http://www.w3.org/2000/svg"
            >
                <g id={"m"} className={styles.svgKey} onClick={() => onKeyPress?.("m")}>
                    <rect className={styles.keyRect} x="216.62" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M243.5,90.21h-4.16l-1.16-10.12-3.87,8.08h-3.1l-3.87-8.05-1.19,10.09h-4.16l2.19-17.78h3.38l5.19,11.12,5.11-11.12h3.46l2.17,17.78Z" />
                </g>
                <g id={"n"} className={styles.svgKey} onClick={() => onKeyPress?.("n")}>
                    <rect className={styles.keyRect} x="184.14" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M202.94,72.43h4.05v17.78h-3.56l-5.83-10.22v10.22h-4.05v-17.78h3.72l5.68,10.09v-10.09Z" />
                </g>
                <g id={"b"} className={styles.svgKey} onClick={() => onKeyPress?.("b")}>
                    <rect className={styles.keyRect} x="151.89" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M174.75,85.1c0,2.43-1.57,5.11-5.76,5.11h-7.72v-17.78h7.2c3.25,0,5.34,1.96,5.34,4.59,0,1.24-.46,3.1-2.5,3.69,2.35.34,3.43,2.35,3.43,4.39ZM168.2,75.97h-2.86v3.41h2.84c.96,0,1.6-.62,1.6-1.7,0-.9-.46-1.7-1.57-1.7ZM168.51,86.68c1.45,0,2.17-.98,2.17-1.99,0-.93-.65-1.99-2.17-1.99h-3.17v3.97h3.17Z" />
                </g>
                <g id={"v"} className={styles.svgKey} onClick={() => onKeyPress?.("v")}>
                    <rect className={styles.keyRect} x="119.58" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M138.66,72.43h4.26l-5.42,17.78h-3.59l-5.42-17.78h4.21l2.99,11.25,2.97-11.25Z" />
                </g>
                <g id={"c"} className={styles.svgKey} onClick={() => onKeyPress?.("c")}>
                    <rect className={styles.keyRect} x="87.21" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M95.08,81.28c0-5.01,4.03-9.16,9.03-9.16,3.12,0,5.86,1.57,7.48,3.95l-3.15,2.19c-.93-1.45-2.3-2.32-4.16-2.32-2.99,0-5.14,2.4-5.14,5.34s2.06,5.42,5.11,5.42c1.88,0,3.25-.88,4.18-2.32l3.15,2.19c-1.63,2.37-4.36,3.95-7.48,3.95-5.01,0-9.03-4.18-9.03-9.24Z" />
                </g>
                <g id={"x"} className={styles.svgKey} onClick={() => onKeyPress?.("x")}>
                    <rect className={styles.keyRect} x="54.95" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M79.64,90.21h-4.77l-3.79-6.25-3.79,6.25h-4.75l6.12-9.47-5.6-8.31h4.9l3.12,5.08,3.17-5.08h4.85l-5.63,8.31,6.17,9.47Z" />
                </g>
                <g id={"z"} className={styles.svgKey} onClick={() => onKeyPress?.("z")}>
                    <rect className={styles.keyRect} x="22.69" y="65.19" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M45.4,72.43v2.92l-7.98,11.33h7.98v3.54h-13.16v-2.92l7.85-11.33h-7.51v-3.54h12.83Z" />
                </g>
                <g id={"l"} className={styles.svgKey} onClick={() => onKeyPress?.("l")}>
                    <rect className={styles.keyRect} x="269.32" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M284.21,54.42h6.53v3.54h-10.58v-17.78h4.05v14.25Z" />
                </g>
                <g id={"k"} className={styles.svgKey} onClick={() => onKeyPress?.("k")}>
                    <rect className={styles.keyRect} x="237.06" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M260.43,57.95h-5.19l-5.24-6.97v6.97h-4.05v-17.78h4.05v7.18l4.62-7.18h4.83l-5.91,8.8,6.89,8.98Z" />
                </g>
                <g id={"j"} className={styles.svgKey} onClick={() => onKeyPress?.("j")}>
                    <rect className={styles.keyRect} x="204.8" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M216.62,57.87l.36-3.66c.8.28,2.25.28,2.37.28,1.32,0,1.83-1.01,1.83-2.25v-12.43h4.05v12.43c0,3.28-1.57,6.07-5.88,6.07-.49,0-1.73-.13-2.74-.44Z" />
                </g>
                <g id={"h"} className={styles.svgKey} onClick={() => onKeyPress?.("h")}>
                    <rect className={styles.keyRect} x="173.45" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M192.51,40.17h4.05v17.78h-4.05v-7.02h-5.86v7.02h-4.05v-17.78h4.05v7.12h5.86v-7.12Z" />
                </g>
                <g id={"g"} className={styles.svgKey} onClick={() => onKeyPress?.("g")}>
                    <rect className={styles.keyRect} x="141.19" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M148.39,49.07c0-5.06,4-9.21,9.14-9.21,2.81,0,5.27,1.19,6.81,3.05l-2.99,2.5c-.96-1.11-2.3-1.78-3.82-1.78-2.86,0-5.06,2.48-5.06,5.45s2.14,5.58,5.19,5.58c1.99,0,4.18-1.11,4.18-2.86h-5.01v-3.28h9.42c0,6.74-3.74,9.76-8.49,9.76-5.47,0-9.37-4.18-9.37-9.19Z" />
                </g>
                <g id={"f"} className={styles.svgKey} onClick={() => onKeyPress?.("f")}>
                    <rect className={styles.keyRect} x="108.93" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M130.68,43.71h-7.2v3.74h5.7v3.51h-5.7v6.99h-4.05v-17.78h11.25v3.54Z" />
                </g>
                <g id={"d"} className={styles.svgKey} onClick={() => onKeyPress?.("d")}>
                    <rect className={styles.keyRect} x="76.65" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M92.24,40.17c5.14,0,8.1,3.87,8.1,8.93s-2.97,8.85-8.1,8.85h-7.02v-17.78h7.02ZM92.24,54.42c2.66,0,4.03-2.56,4.03-5.32s-1.37-5.39-4.03-5.39h-2.97v10.71h2.97Z" />
                </g>
                <g id={"s"} className={styles.svgKey} onClick={() => onKeyPress?.("s")}>
                    <rect className={styles.keyRect} x="44.3" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M53.93,52.77h4.05c0,1.14,1.14,2.01,2.53,2.01,1.32,0,2.32-.67,2.32-1.83,0-.7-.39-1.34-1.96-1.86l-2.12-.64c-3.92-1.06-4.67-3.46-4.67-5.14,0-3.2,2.74-5.45,6.27-5.45s6.01,2.04,6.01,5.5h-4.05c0-1.06-.64-1.96-2.04-1.96-1.26,0-2.09.85-2.09,1.83,0,.36.1,1.16,1.75,1.63l1.86.59c2.53.77,5.11,2.07,5.11,5.29,0,3.82-3.3,5.52-6.56,5.52-3.79,0-6.43-2.22-6.43-5.5Z" />
                </g>
                <g id={"a"} className={styles.svgKey} onClick={() => onKeyPress?.("a")}>
                    <rect className={styles.keyRect} x="11.94" y="32.93" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M32.53,57.95l-1.34-4.13h-6.25l-1.32,4.13h-4.34l6.58-17.78h4.41l6.56,17.78h-4.31ZM26.05,50.31h4l-2.01-6.27-1.99,6.27Z" />
                </g>
                <g id={"p"} className={styles.svgKey} onClick={() => onKeyPress?.("p")}>
                    <rect className={styles.keyRect} x="288.93" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M305.73,7.91c4.13,0,5.99,2.94,5.99,5.88s-1.86,5.86-5.99,5.86h-3.28v6.04h-4.05V7.91h7.33ZM305.55,16.12c1.52,0,2.09-1.19,2.09-2.32s-.57-2.35-2.06-2.35h-3.12v4.67h3.1Z" />
                </g>
                <g id={"o"} className={styles.svgKey} onClick={() => onKeyPress?.("o")}>
                    <rect className={styles.keyRect} x="256.67" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M263.72,16.79c0-5.03,4-9.19,9.09-9.19s9.06,4.16,9.06,9.19-4.05,9.21-9.06,9.21-9.09-4.18-9.09-9.21ZM277.79,16.79c0-2.97-2.04-5.37-5.01-5.37s-4.98,2.4-4.98,5.37,1.99,5.39,4.98,5.39,5.01-2.43,5.01-5.39Z" />
                </g>
                <g id={"i"} className={styles.svgKey} onClick={() => onKeyPress?.("i")}>
                    <rect className={styles.keyRect} x="225.15" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M239.26,25.69V7.91h4.05v17.78h-4.05Z" />
                </g>
                <g id={"u"} className={styles.svgKey} onClick={() => onKeyPress?.("u")}>
                    <rect className={styles.keyRect} x="193.64" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M202.84,19.19V7.75h4.05v11.12c0,2.25,1.42,3.12,2.89,3.12s2.87-.88,2.87-3.12V7.75h4.05v11.43c0,4.1-3.25,6.66-6.92,6.66s-6.94-2.56-6.94-6.66Z" />
                </g>
                <g id={"y"} className={styles.svgKey} onClick={() => onKeyPress?.("y")}>
                    <rect className={styles.keyRect} x="161.38" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M181.66,7.91h4.83l-6.94,9.83v7.95h-4.08v-8.03l-6.92-9.76h4.83l4.1,6.56,4.18-6.56Z" />
                </g>
                <g id={"t"} className={styles.svgKey} onClick={() => onKeyPress?.("t")}>
                    <rect className={styles.keyRect} x="129.31" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M152.16,7.91v3.54h-4.7v14.25h-4.05v-14.25h-4.7v-3.54h13.45Z" />
                </g>
                <g id={"r"} className={styles.svgKey} onClick={() => onKeyPress?.("r")}>
                    <rect className={styles.keyRect} x="97.76" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M116.01,25.69l-4.08-6.25h-.83v6.25h-4.05V7.91h7.28c4.13,0,5.99,2.94,5.99,5.88,0,2.5-1.86,4.9-4.16,5.42l4.57,6.48h-4.72ZM111.11,11.45v4.8h2.58c1.78,0,2.56-1.16,2.56-2.35s-.8-2.45-2.45-2.45h-2.68Z" />
                </g>
                <g id={"e"} className={styles.svgKey} onClick={() => onKeyPress?.("e")}>
                    <rect className={styles.keyRect} x="65.61" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M79.97,22.16h7.59v3.54h-11.64V7.91h11.41v3.54h-7.36v3.66h6.45v3.64h-6.45v3.41Z" />
                </g>
                <g id={"w"} className={styles.svgKey} onClick={() => onKeyPress?.("w")}>
                    <rect className={styles.keyRect} x="33.46" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M56.69,7.91h4.41l-6.04,17.78h-3.15l-2.37-9.03-2.3,9.03h-3.18l-5.99-17.78h4.36l3.28,10.63,2.19-8.1h3.33l2.17,8.16,3.28-10.69Z" />
                </g>
                <g id={"q"} className={styles.svgKey} onClick={() => onKeyPress?.("q")}>
                    <rect className={styles.keyRect} x="1.18" y=".67" width="32.26" height="32.26" />
                    <path className={styles.keyPath} d="M22.65,22.85l1.7,2.81-2.84,1.7-1.83-3.05c-.75.21-1.55.31-2.35.31-5.08,0-9.09-4.18-9.09-9.21s4-9.19,9.09-9.19,9.06,4.16,9.06,9.19c0,3.05-1.47,5.76-3.74,7.43ZM17.54,20.82l-1.42-2.37,2.84-1.68,1.68,2.76c1.06-.98,1.68-2.45,1.68-4.1,0-2.97-2.04-5.37-5.01-5.37s-4.98,2.4-4.98,5.37,1.99,5.39,4.98,5.39h.23Z" />
                </g>
                <g id="back" className={styles.svgKey} onClick={() => onKeyPress?.("back")}>
                    <rect className={styles.keyRect} x="275.75" y="65.19" width="45.45" height="32.26" />
                    <polygon className={styles.keyPath} points="314.74 78.15 290.22 78.15 290.22 73.31 282.2 81.32 290.22 89.33 290.22 84.49 314.74 84.49 314.74 78.15" />
                </g>
            </svg>
        </div>
    );
};

export default Keyboard;
