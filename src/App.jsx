// import { useState } from 'react'
import "./App.css";
import movies_netflix from "../../movies_netflix.json";
import Header from "./components/Header";
import Section from "./components/Section";

function App() {
  return (
    <>
      <div className="app">
        <Header />

        {movies_netflix.map((props) => (
          <Section
            key={props.category}
            category={props.category}
            images={props.images}
          />
        ))}
      </div>
    </>
  );
}

export default App;
