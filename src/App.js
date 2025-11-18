import React, { useState } from "react";
import ImageSlider from "./components/ImageSlider";
import Landing from "./components/Landing";
import "./components/Slider.css";

function App() {
  const [showSlider, setShowSlider] = useState(false);

  return (
    <div className="main-container">
      {!showSlider ? (
        <Landing onStart={() => setShowSlider(true)} />
      ) : (
        <div className={`page slider-page enter`}>
          <h1 className="text-center mt-4 visually-hidden">Welcome to My Surprise App</h1>
          <ImageSlider />
        </div>
      )}
    </div>
  );
}

export default App;
