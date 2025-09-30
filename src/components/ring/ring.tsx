import React from "react";

interface RingProps {
  width: number;        // Width of the ring
  index: number;        // Position in the stack (0 = bottom)
}

function Ring({ width, index }: RingProps): React.JSX.Element {
  // Calculate left position based on rod
  const left = (-width) / 2 + 20;

  // Calculate bottom position based on index
  const bottom = 20 * index + 100;

  return (
    <div
      className="ring"
      style={{
        position: "absolute",
        width: `${width}px`,
        height: "20px",
        backgroundColor: "rgb(255, 165, 0)", // Orange ring
        borderRadius: "10px",
        left: `${left}px`,
        bottom: `${bottom}px`,
        transition: "all 0.8s ease", // Smooth movement when updated
        zIndex: 1000, 
      }}
    ></div>
  );
};

export default Ring;