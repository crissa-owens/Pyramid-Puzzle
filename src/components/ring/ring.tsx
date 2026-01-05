import React from "react";
import { useState } from "react";
import "./ring.css";


interface RingProps {
  width: number;   // Width of the ring (represents size)
  index: number;   // Position in the stack (0 = bottom)
}

const ringColors: Record<number, string> = {
  1: "#FF6B6B", // smallest
  2: "#FF924C",
  3: "#FFD93D",
  4: "#6BCB77",
  5: "#00C9A7",
  6: "#4D96FF",
  7: "#9D4EDD", // largest
};

interface RingProps {
  width: number;
  index: number;
  rod: string;
  isTop: boolean; // <-- we’ll pass this from App
}

function Ring({ width, index, rod, isTop }: RingProps): React.JSX.Element {
  const [shaking, setShaking] = useState(false);

  const size = (width - 50) / 25 + 1;
  const color = ringColors[size] ?? "#ccc";

  const handleDragStart = (e: React.DragEvent) => {
    if (!isTop) {
      e.preventDefault(); // block dragging
      setShaking(true);   // trigger shake
      setTimeout(() => setShaking(false), 400); // remove after animation
      return;
    }
    e.dataTransfer.setData("sourceRod", rod);
  };

  return (
    <div
      className={`ring ${shaking ? "shake" : ""}`}
      draggable={isTop}
      onDragStart={handleDragStart}
      style={{
        position: "absolute",
        width: `${width}px`,
        height: "3vh",
        backgroundColor: `${color}`, 
        borderRadius: "10px",
        left: `${(-width) / 2 + 7}px`,
        bottom: `${3 * index + 0.4}vh`,
        transition: "transform 0.2s ease",
        zIndex: 1000,
      }}
    />
  );
}

export default Ring;