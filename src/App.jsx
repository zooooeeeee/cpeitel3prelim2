import { useState } from "react";
import skills from "./data";
import "./App.css";

function App() {
  const [index, setIndex] = useState(0);

  const prevSkill = () => {
    setIndex(index === 0 ? skills.length - 1 : index - 1);
  };

  const nextSkill = () => {
    setIndex(index === skills.length - 1 ? 0 : index + 1);
  };

  const { skill, description, image } = skills[index];

  return (
    <div className="container">
      <h1>10 Things that Require Zero Talent</h1>
      <h3>by Loraine Ann Escritor</h3>

      <img src={image} alt={skill} className="skill-image" />

      <h2>{skill}</h2>
      <p>{description}</p>

      <div className="buttons">
        <button onClick={prevSkill}>Back</button>
        <button onClick={nextSkill}>Next</button>
      </div>
    </div>
  );
}

export default App;