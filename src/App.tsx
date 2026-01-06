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
}

function App(): React.JSX.Element {
  // State for each rod: arrays of ring widths
  const [rod1Rings, setRod1Rings] = useState<number[]>([]);
  const [rod2Rings, setRod2Rings] = useState<number[]>([]);
  const [rod3Rings, setRod3Rings] = useState<number[]>([]);

  const [moves, setMoves] = useState(0);
  const [ringsVariant, setRingsVariant] = useState<"three" | "five" | "seven">("three");
  const [instructionsVisible, setInstructionsVisible] = useState(true);
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"error" | "success" | "info">("info");

  // Load state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const state: GameState = JSON.parse(saved);
        setRod1Rings(state.rod1Rings);
        setRod2Rings(state.rod2Rings);
        setRod3Rings(state.rod3Rings);
        setMoves(state.moves);
        setRingsVariant(state.ringsVariant);
      } catch (e) {
        console.error("Failed to load saved state:", e);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const state: GameState = {
      rod1Rings,
      rod2Rings,
      rod3Rings,
      moves,
      ringsVariant,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [rod1Rings, rod2Rings, rod3Rings, moves, ringsVariant]);

  const showModal = (title: string, message: string, type: "error" | "success" | "info" = "info") => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setModalOpen(true);
  };
  


  // Helper to get/set rods
  const getRings = (rod: RodName) =>
    rod === "rod1" ? rod1Rings : rod === "rod2" ? rod2Rings : rod3Rings;

  const setRings = (rod: RodName, rings: number[]) => {
    if (rod === "rod1") setRod1Rings(rings);
    else if (rod === "rod2") setRod2Rings(rings);
    else setRod3Rings(rings);
  };

  // Start game
  const onStart = () => {
    if (rod1Rings.length || rod2Rings.length || rod3Rings.length) return;

    let rings: number[] = [];
    if (ringsVariant === "three") {
      rings = [200, 175, 150];
    
    } else if (ringsVariant === "five") {
      rings = [200, 175, 150, 125, 100];
    
    } else {
      rings = [200, 175, 150, 125, 100, 75, 50];
    
    }

    setRod1Rings(rings);
    setRod2Rings([]);
    setRod3Rings([]);
    setMoves(0);
  };

  // Reset game
  const onReset = () => {
    setRod1Rings([]);
    setRod2Rings([]);
    setRod3Rings([]);
    setMoves(0);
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
  setMoves(prev => prev + 1);

  const winCount = ringsVariant === "three" ? 3 : ringsVariant === "five" ? 5 : 7;
  if (destination === "rod3" && destRings.length === winCount) {
    showModal("🎉 You Win!", `Moves: ${moves + 1}\nMinimum possible: ${Math.pow(2, winCount) - 1}`, "success");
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
        setRingsVariant={setRingsVariant}
        setInstructionsVisible={setInstructionsVisible}
        onStart={onStart}
        onReset={onReset}
        instructionsVisible={instructionsVisible}
        ringsVariant={ringsVariant}
      />

      <div className="main-area">
        {instructionsVisible && (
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
        <div className="moves">Moves: {moves}</div>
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
