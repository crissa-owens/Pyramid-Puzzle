import React from "react";

type RodName = "rod1" | "rod2" | "rod3";

interface RodProps {
  id: string;
  backgroundColor: string;
  onClick: (rod: RodName) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  children: React.ReactNode;
}

function Rod({
  id,
  backgroundColor,
  onClick,
  onMouseEnter,
  onMouseLeave,
  children,
}: RodProps): React.JSX.Element {
  return (
    <div
      className="rod"
      style={{
        width: "20px",
        minHeight: "250px",
        backgroundColor,
        border: "2px solid black",
        borderRadius: "5px",
        display: "flex",
        flexDirection: "column-reverse",
        alignItems: "center",
        padding: "10px",
        position: "relative",
        transition: "background-color 0.2s ease", // smooth hover effect
      }}
      onClick={() => onClick(id as RodName)} // attach click handler
      onMouseEnter={onMouseEnter} // attach hover handler
      onMouseLeave={onMouseLeave} // attach leave handler
    >
      {children}
      <div
        className="rod-base"
        style={{
          width: "100%",
          height: "20px",
          backgroundColor,
          marginTop: "10px",
        }}
      ></div>
    </div>
  );
}

export default Rod;
