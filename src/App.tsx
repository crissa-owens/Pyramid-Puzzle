/* App.tsx */
import React, { useState, useEffect } from "react";
import "./App.css";
import Rod from "./components/rod/rod";
import  Ring  from "./components/ring/ring";
import Header from "./components/header/header";
import Modal from "./components/modal/modal";

type RodName = "rod1" | "rod2" | "rod3";

const STORAGE_KEY = "pyramidPuzzleState";

interface GameState {
  rod1Rings: number[];
  rod2Rings: number[];
  rod3Rings: number[];
  moves: number;
  ringsVariant: "three" | "five" | "seven";
  theme: "light" | "dark";
  instructionsVisible: boolean;
}

const defaultState: GameState = {
  rod1Rings: [],
  rod2Rings: [],
  rod3Rings: [],
  moves: 0,
  ringsVariant: "three",
  theme: "light",
  instructionsVisible: true,
};

function loadInitialState(): GameState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultState;
  } catch (e) {
    console.error("Failed to load saved state:", e);
    return defaultState;
  }
}

/**
 * App component - Main game component for the Pyramid Puzzle (Tower of Hanoi) game.
 * 
 * Manages the complete game state including:
 * - Ring positions across three rods (rod1, rod2, rod3)
 * - Game progression (moves counter, win state)
 * - User preferences (theme, ring variant, instructions visibility)
 * - Modal notifications for user feedback
 * 
 * Features:
 * - Persists game state to localStorage
 * - Supports three difficulty levels (3, 5, or 7 rings)
 * - Validates ring movements according to Tower of Hanoi rules
 * - Tracks and displays move count
 * - Displays win condition with optimal move calculation
 * - Theme switching (light/dark mode)
 * - Toggleable game instructions
 * 
 * @returns {React.JSX.Element} The main application interface with header, game board, and modal
 */
function App(): React.JSX.Element {
  const [gameState, setGameState] = useState<GameState>(loadInitialState);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"error" | "success" | "info">("info");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    document.documentElement.setAttribute("data-theme", gameState.theme);
  }, [gameState]);

  const showModal = (title: string, message: string, type: "error" | "success" | "info" = "info") => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };

  const getRings = (rod: RodName) =>
    rod === "rod1" ? gameState.rod1Rings : rod === "rod2" ? gameState.rod2Rings : gameState.rod3Rings;

  const setRings = (rod: RodName, rings: number[]) => {
    setGameState(prev => ({
      ...prev,
      ...(rod === "rod1" && { rod1Rings: rings }),
      ...(rod === "rod2" && { rod2Rings: rings }),
      ...(rod === "rod3" && { rod3Rings: rings }),
    }));
  };

  // Start game
  const onStart = () => {
    if (gameState.rod1Rings.length || gameState.rod2Rings.length || gameState.rod3Rings.length) return;

    let rings: number[] = [];
    if (gameState.ringsVariant === "three") {
      rings = [200, 175, 150];
    
    } else if (gameState.ringsVariant === "five") {
      rings = [200, 175, 150, 125, 100];
    
    } else {
      rings = [200, 175, 150, 125, 100, 75, 50];
    
    }

    setGameState(prev => ({
      ...prev,
      rod1Rings: rings,
      rod2Rings: [],
      rod3Rings: [],
      moves: 0,
    }));
  };

  // Reset game
  const onReset = () => {
    setGameState(prev => ({
      ...prev,
      rod1Rings: [],
      rod2Rings: [],
      rod3Rings: [],
      moves: 0,
    }));
  };

  // Move logic
  const moveRing = (source: RodName, destination: RodName) => {
  if (source === destination) return;

  const sourceRings = [...getRings(source)];
  const destRings = [...getRings(destination)];

  if (!sourceRings.length) return;

  const ring = sourceRings.pop()!;
  if (destRings.length && destRings[destRings.length - 1] < ring) {
    showModal("Invalid Move", "Cannot place a larger ring on a smaller ring.", "error");
    sourceRings.push(ring);
    return;
  }

  destRings.push(ring);
  setRings(source, sourceRings);
  setRings(destination, destRings);
  setGameState(prev => ({ ...prev, moves: prev.moves + 1 }));

  const winCount = gameState.ringsVariant === "three" ? 3 : gameState.ringsVariant === "five" ? 5 : 7;
  if (destination === "rod3" && destRings.length === winCount) {
    showModal("🎉 You Win!", `Moves: ${gameState.moves + 1}\nMinimum possible: ${Math.pow(2, winCount) - 1}`, "success");
  }
};

  return (
    <div className="App">
      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        type={modalType}
        onClose={() => setModalOpen(false)}
      />
      <Header
        setRingsVariant={(variant: "three" | "five" | "seven" | ((prev: "three" | "five" | "seven") => "three" | "five" | "seven")) => {
          if (typeof variant === "function") {
            setGameState(prev => ({ ...prev, ringsVariant: variant(prev.ringsVariant) }));
          } else {
            setGameState(prev => ({ ...prev, ringsVariant: variant }));
          }
        }}
        setInstructionsVisible={(visible: boolean | ((prev: boolean) => boolean)) => {
          if (typeof visible === "function") {
            setGameState(prev => ({ ...prev, instructionsVisible: visible(prev.instructionsVisible) }));
          } else {
            setGameState(prev => ({ ...prev, instructionsVisible: visible }));
          }
        }}
        onStart={onStart}
        onReset={onReset}
        instructionsVisible={gameState.instructionsVisible}
        ringsVariant={gameState.ringsVariant}
        theme={gameState.theme}
        setTheme={(theme: "light" | "dark") => setGameState(prev => ({ ...prev, theme }))}
      />

      <div className="main-area">
        {gameState.instructionsVisible && (
        <div className="instructions">
            <h2>Instructions</h2>
            <ul>
              <li>Only one ring can be moved at a time.</li>
              <li>A ring can only be placed on top of a larger ring or an empty rod.</li>
              <li>Click on a rod to select it, then click on another rod to move the top ring.</li>
              <li>Try to complete the puzzle in the fewest moves possible!</li>
            </ul>
        </div>
      )}
        <div className="moves">Moves: {gameState.moves}</div>
        <div
          className="puzzle-container"
          style={{ display: "flex", justifyContent: "space-around" }}
        >
          {(["rod1", "rod2", "rod3"] as RodName[]).map((rod) => (
            <Rod
              key={rod}
              id={rod}
              onDropRing={moveRing}
            >
              {(() => {
                const rings = getRings(rod);
                return rings.map((width, idx) => (
                  <Ring key={idx} width={width} index={idx} rod={rod} isTop={idx === rings.length - 1} />
                ));
              })()}
            </Rod>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
