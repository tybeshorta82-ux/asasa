// src/App.jsx

import React from "react";
import data from "./data";
import Card from "./components/Card";
import "./App.css";
const App = () => {
  const goToSite = () => {
    window.open("https://lichess.org", "_blank");
  };

  return (
    <div className="container">
      <button className="btn" onClick={goToSite}>
        Go to Lichess
      </button>

      <div className="cards">
        {data.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default App;