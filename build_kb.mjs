import fs from 'fs';

const svgCode = fs.readFileSync('C:/Users/pc/Documents/Projects/triviagg/app/svg/keyboard.svg', 'utf8');

let reactCode = svgCode
    .replace(/<\?xml.*\?>\n?/g, '')
    .replace(/<svg[\s\S]*?>/, '')
    .replace(/<\/svg>/, '')
    .trim();

// Add class names
reactCode = reactCode
    .replace(/<rect/g, '<rect className={styles.keyRect}')
    .replace(/<path/g, '<path className={styles.keyPath}')
    .replace(/<g id="([a-z])">/g, '<g id={"$1"} className={styles.svgKey} onClick={() => onKeyPress?.("$1")}>');

const componentCode = `import React from 'react';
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
                ${reactCode.split('\\n').join('\\n                ')}
            </svg>
        </div>
    );
};

export default Keyboard;
`;

fs.writeFileSync('C:/Users/pc/Documents/Projects/triviagg/app/components/keyboard/keyboard.tsx', componentCode);
console.log('Keyboard component generated successfully!');
