import React from "react";
import Ring from "../ring/ring";

interface RingDisplayProps {
  rod1Rings: number[];
  rod2Rings: number[];
  rod3Rings: number[];
}

function RingDisplayComponent({rod1Rings, rod2Rings, rod3Rings}: RingDisplayProps) : React.JSX.Element {

  return (
    <div className="ring-display-container">
      {/* Rod 1 */}
      {rod1Rings.map((width, idx) => (
        <Ring key={`r1-${idx}`} width={width} index={idx} />
      ))}

      {/* Rod 2 */}
      {rod2Rings.map((width, idx) => (
        <Ring key={`r2-${idx}`} width={width} index={idx} />
      ))}

      {/* Rod 3 */}
      {rod3Rings.map((width, idx) => (
        <Ring key={`r3-${idx}`} width={width} index={idx} />
      ))}
    </div>
  );
};
export default RingDisplayComponent;