import React from "react";
import "./rod.css";

type RodName = "rod1" | "rod2" | "rod3";

interface RodProps {
  id: string;
  onClick?: (rod: string) => void;
  onDropRing: (sourceRod: RodName, destRod: RodName) => void;
  children: React.ReactNode;
}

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
