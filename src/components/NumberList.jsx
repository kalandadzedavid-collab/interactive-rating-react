import React from "react";

const NumberList = ({ onSelect, selectedNum }) => {
  let numbers = [1, 2, 3, 4, 5];

  return (
    <div style={{ display: "flex", gap: "21px", marginBottom: "32px" }}>
      {numbers.map((num) => (
        <button
          onClick={() => onSelect(num)}
          key={num}
          style={selectedNum == num ? selectedStyle : buttonStyle}
        >
          {num}
        </button>
      ))}
    </div>
  );
};

export default NumberList;

let buttonStyle = {
  color: "#969FAD",
  fontSize: 16,
  fontFamily: "Overpass",
  fontWeight: "700",
  lineHeight: "24px",
  letterSpacing: 0.2,
  wordWrap: "break-word",
  width: "51px",
  height: "51px",
  borderRadius: "50%",
  background: "#262E38",
  border: 0,

};

let selectedStyle = {
  color: "#262E38",
  background: "#FFFFFF",
  fontSize: 16,
  fontFamily: "Overpass",
  fontWeight: "700",
  lineHeight: "24px",
  letterSpacing: 0.2,
  wordWrap: "break-word",
  width: "51px",
  height: "51px",
  borderRadius: "50%",

  border: 0,
};
