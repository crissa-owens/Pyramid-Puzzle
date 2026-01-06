/* rod.tsx */
import React from "react";
import "./rod.css";

type RodName = "rod1" | "rod2" | "rod3";

interface RodProps {
  id: string;
  onClick?: (rod: string) => void;
  onDropRing: (sourceRod: RodName, destRod: RodName) => void;
  children: React.ReactNode;
}

/**
 * A rod component for the Pyramid Puzzle game that handles ring drops.
 * 
 * @component
 * @param {RodProps} props - The component props
 * @param {string} props.id - The unique identifier for the rod
 * @param {(sourceRod: RodName, targetRod: RodName) => void} props.onDropRing - Callback function invoked when a ring is dropped on the rod
 * @param {React.ReactNode} props.children - The ring elements to be rendered on the rod
 * @returns {React.JSX.Element} A rod container with drag-over and drop handling capabilities
 */
function Rod({
  id,
  onDropRing,
  children,
}: RodProps): React.JSX.Element {
  return (
    <div className="rod-container"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          const sourceRod = e.dataTransfer.getData("sourceRod");
          if (sourceRod) onDropRing(sourceRod as RodName, id as RodName);
        }}>
      <div className="rod"
      >
      {children}
      <div className="rod-base"></div>
    </div>
    </div>

  );
}

export default Rod;
