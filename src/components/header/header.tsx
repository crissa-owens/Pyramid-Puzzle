/* header.tsx */
import React from "react";
import "./header.css";

interface HeaderProps {
    setRingsVariant: React.Dispatch<React.SetStateAction<"three" | "five" | "seven">>;
    setInstructionsVisible: React.Dispatch<React.SetStateAction<boolean>>;
    onStart: () => void;
    onReset: () => void;
    instructionsVisible: boolean;
    ringsVariant: "three" | "five" | "seven";
    theme: "light" | "dark";
    setTheme: (theme: "light" | "dark") => void;
}

/**
 * Header component for the Pyramid Puzzle application.
 * Displays the app title and provides controls for game configuration and settings.
 * 
 * @param {HeaderProps} props - The component props
 * @param {Function} props.setRingsVariant - Function to set the number of rings (3, 5, or 7)
 * @param {Function} props.setInstructionsVisible - Function to toggle instructions visibility
 * @param {Function} props.onStart - Callback function triggered when Start button is clicked
 * @param {Function} props.onReset - Callback function triggered when Reset button is clicked
 * @param {boolean} props.instructionsVisible - Current visibility state of instructions
 * @param {"three" | "five" | "seven"} props.ringsVariant - Current selected number of rings
 * @param {"dark" | "light"} props.theme - Current theme setting
 * @param {Function} props.setTheme - Function to update the theme and apply it to the document
 * 
 * @returns {React.JSX.Element} The rendered header component with controls
 */
function Header({setRingsVariant, setInstructionsVisible, onStart, onReset, instructionsVisible, ringsVariant, theme, setTheme}:HeaderProps): React.JSX.Element {
    
    return (
        <div className="header-container">
            <header className="app-header">
                <h1>Pyramid Puzzle</h1>
            </header>
            <div className="controls">
                <div className="button-bar">
                    <select
                        value={ringsVariant}
                        onChange={e => setRingsVariant(e.target.value as "three" | "five" | "seven")}
                        >
                        <option value="three">3 Rings</option>
                        <option value="five">5 Rings</option>
                        <option value="seven">7 Rings</option>
                    </select>
                    <button onClick={onStart}>Start</button>
                    <button onClick={onReset}>Reset</button>
                    <button onClick={() => setInstructionsVisible(prev => !prev)}>
                        {instructionsVisible ? "Hide Instructions" : "Show Instructions"}
                    </button>
                    <button onClick={() => {
                        const newTheme = theme === "dark" ? "light" : "dark";
                        setTheme(newTheme);
                        document.documentElement.setAttribute("data-theme", newTheme);
                        }}>
                        Toggle Theme
                    </button>
                </div>
            </div>
        </div>
    ); 
}

export default Header;