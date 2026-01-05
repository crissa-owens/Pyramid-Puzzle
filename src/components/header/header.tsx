import React from "react";
import "./header.css";

interface HeaderProps {
    setRingsVariant: React.Dispatch<React.SetStateAction<"three" | "five" | "seven">>;
    setInstructionsVisible: React.Dispatch<React.SetStateAction<boolean>>;
    onStart: () => void;
    onReset: () => void;
    instructionsVisible: boolean;
    ringsVariant: "three" | "five" | "seven";
}

function Header({setRingsVariant, setInstructionsVisible, onStart, onReset, instructionsVisible, ringsVariant}:HeaderProps): React.JSX.Element {
    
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
                        const current = document.documentElement.getAttribute("data-theme");
                        document.documentElement.setAttribute("data-theme", current === "dark" ? "light" : "dark");
                        }}>
                        Toggle Theme
                    </button>
                </div>
            </div>
        </div>
    ); 
}

export default Header;