import { useState } from "react";
import NumberList from "./components/NumberList";
import ResultComponent from "./components/ResultComponent";
import MainPage from "./components/MainPage";

const App = () => {
  let [selectedNum, setSelectedNum] = useState(null);
  let [isSubmit, setIsSubmit] = useState(false);

  function handleSelectedNum(num) {
    setSelectedNum(num);
  }

  function handleSubmit() {
    selectedNum != null && setIsSubmit(true);
    console.log("works");
  }

  return (
    <>
      {isSubmit ? (
        <ResultComponent paraStyle={paraStyle} h2Style={h2Style} contStyle={containerStyle} selected={selectedNum} />
      ) : (
        <MainPage paraStyle={paraStyle} h2Style={h2Style} contStyle={containerStyle} submit={handleSubmit}>
          <NumberList
            onSelect={handleSelectedNum}
            selectedNum={selectedNum}
          ></NumberList>
        </MainPage>
      )}
    </>
  );
};

export default App;

let containerStyle = {
  width: "412px",
  height: "416px",
  borderRadius: "30px",
  background:
    "radial-gradient(98.96% 98.96% at 50% 0%, #232A34 0%, #181E27 100%)",
  padding: "32px",
};

let h2Style = {
  color: "white",
  fontSize: 28,
  fontFamily: "Overpass",
  fontWeight: "700",
  wordWrap: "break-word",
  marginBottom: "7px",
};

let paraStyle = {
  color: "#969FAD",
  fontSize: 15,
  fontFamily: "Overpass",
  fontWeight: "400",
  lineHeight: "24px",
  wordWrap: "break-word",
  marginBottom: "24px",
};