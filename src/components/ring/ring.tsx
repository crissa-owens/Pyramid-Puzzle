/* ring.tsx */
import React from "react";
import { useState } from "react";
import "./ring.css";


interface RingProps {
  width: number;
  index: number;
}

const ringColors: Record<number, string> = {
  1: "#FF6B6B",
  2: "#FF924C",
  3: "#FFD93D",
  4: "#6BCB77",
  5: "#00C9A7",
  6: "#4D96FF",
  7: "#9D4EDD",
};

interface RingProps {
  width: number;
  index: number;
  rod: string;
  isTop: boolean; 
}

/**
 * Ring component for the Pyramid Puzzle game.
 * 
 * Renders an individual ring that can be dragged between rods.
 * Only the top ring on a rod can be dragged; attempting to drag non-top rings
 * triggers a shake animation to provide visual feedback.
 * 
 * @component
 * @example
 * <Ring width={100} index={0} rod="rod1" isTop={true} />
 * 
 * @param {RingProps} props - The component props
 * @param {number} props.width - The width of the ring in pixels
 * @param {number} props.index - The vertical index/position of the ring on the rod
 * @param {string} props.rod - The identifier of the rod the ring is currently on
 * @param {boolean} props.isTop - Whether this ring is at the top of its rod (draggable)
 * @returns {React.JSX.Element} The rendered ring element
 */
function Ring({ width, index, rod, isTop }: RingProps): React.JSX.Element {
  const [shaking, setShaking] = useState(false);

  const size = (width - 50) / 25 + 1;
  const color = ringColors[size] ?? "#ccc";

  const handleDragStart = (e: React.DragEvent) => {
    if (!isTop) {
      e.preventDefault();
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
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