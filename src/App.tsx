import React, { useState } from "react";
import "./App.css";
import Rod from "./components/rod/rod";
import  Ring  from "./components/ring/ring";

type RodName = "rod1" | "rod2" | "rod3";

function App(): React.JSX.Element {
  // State for each rod: arrays of ring widths
  const [rod1Rings, setRod1Rings] = useState<number[]>([]);
  const [rod2Rings, setRod2Rings] = useState<number[]>([]);
  const [rod3Rings, setRod3Rings] = useState<number[]>([]);

  const [moves, setMoves] = useState(0);
  const [ringsVariant, setRingsVariant] = useState<"three" | "five" | "seven">("three");
  const [instructionsVisible, setInstructionsVisible] = useState(true);

  const [selectedRod, setSelectedRod] = useState<RodName | null>(null);
  const [hoveredRod, setHoveredRod] = useState<RodName | null>(null);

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
    if (ringsVariant === "three") rings = [200, 175, 150];
    else if (ringsVariant === "five") rings = [200, 175, 150, 125, 100];
    else rings = [200, 175, 150, 125, 100, 75, 50];

    setRod1Rings(rings);
    setRod2Rings([]);
    setRod3Rings([]);
    setMoves(0);
    setSelectedRod(null);
  };

  // Reset game
  const onReset = () => {
    setRod1Rings([]);
    setRod2Rings([]);
    setRod3Rings([]);
    setMoves(0);
    setSelectedRod(null);
  };

  // Handle rod clicks
  const onRodClick = (rod: RodName) => {
    if (!selectedRod) {
      setSelectedRod(rod);
    } else {
      moveRing(selectedRod, rod);
      setSelectedRod(null);
    }
  };

  // Move logic
  const moveRing = (source: RodName, destination: RodName) => {
    const sourceRings = [...getRings(source)];
    const destRings = [...getRings(destination)];

    if (!sourceRings.length) {
      alert("Source rod is empty.");
      return;
    }

    const ring = sourceRings.pop()!;
    if (destRings.length && destRings[destRings.length - 1] < ring) {
      alert("Cannot place larger ring on smaller ring.");
      sourceRings.push(ring);
      return;
    }

    destRings.push(ring);
    setRings(source, sourceRings);
    setRings(destination, destRings);
    setMoves(prev => prev + 1);

    // Check for win
    const winCount = ringsVariant === "three" ? 3 : ringsVariant === "five" ? 5 : 7;
    if (destination === "rod3" && destRings.length === winCount) {
      alert(`You win! Moves: ${moves + 1}. Minimum possible: ${Math.pow(2, winCount) - 1}`);
    }
  };

  // Background color for rods (highlight on hover/selection)
  const getRodColor = (rod: RodName) => {
    if (selectedRod === rod || hoveredRod === rod) return "white";
    return "rgb(255, 238, 175)";
  };

  return (
    <div className="App">
      <h1>Towers of Hanoi</h1>

      <div className="controls">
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
      </div>

      {instructionsVisible && (
        <div className="instructions">
          Move all rings from Rod 1 to Rod 3. Only move one ring at a time, and no larger
          ring can go on top of a smaller ring.
        </div>
      )}

      <div className="rods-container" style={{ display: "flex", justifyContent: "space-around" }}>
        {(["rod1", "rod2", "rod3"] as RodName[]).map(rod => (
          <Rod
            key={rod}
            id={rod}
            backgroundColor={getRodColor(rod)}
            onClick={onRodClick}
            onMouseEnter={() => setHoveredRod(rod)}
            onMouseLeave={() => setHoveredRod(null)}
          >
            {getRings(rod).map((width, idx) => (
              <Ring key={idx} width={width} index={idx} />
            ))}
          </Rod>
        ))}
      </div>

      <div className="moves">Moves: {moves}</div>
    </div>
  );
};

export default App;
