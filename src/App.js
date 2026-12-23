import React, { Component } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import "./App.css";

class App extends Component {
  componentDidMount() {
    console.log("La aplicación se ha cargado correctamente");
  }

  render() {
    return(
      <div className="biblioteca">
        <Header />

        <Song
          titulo="La que no quería nada"
          artista="3am"
          album="Flow City Vol.1"
          duracion="3:20"
        />

        <Song
          titulo="Run Away With Me"
          artista="Carly Rae Jepsen"
          album="Emotion"
          duracion="4:11"
        />

        <Song
          titulo="IDWBL"
          artista="CLV"
          album="Monstercat Instinct Selections 01"
          duracion="3:07"
        />
      </div>
      

    )
  }
}

export default App;
