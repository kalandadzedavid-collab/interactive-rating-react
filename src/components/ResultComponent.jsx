import React from "react";
import "./result.css";

const ResultComponent = ({ selected, contStyle, h2Style, paraStyle }) => {
  {
  }

  return (
    <div class="resultDiv" style={contStyle}>
      <img
        style={{ marginBottom: "29px" }}
        src="Online_payment_Two_Color.svg"
        alt=""
      />
      <button style={resultStyle}>You selected {selected} out of 5</button>

      <div>
        <h2 style={h2Style}>Thank you!</h2>
        <p style={paraStyle}>We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!</p>
      </div>
    </div>
  );
};

export default ResultComponent;

let resultStyle = {
  padding: "5px 12px",
  background: "#262E38",
  borderRadius: "22.5px",
  border: 0,
  color: "#FC7614",
  fontSize: 14,
  fontFamily: "Overpass",
  fontWeight: "400",
  lineHeight: "22px",
  wordWrap: "break-word",
  marginBottom: "24px"
};
