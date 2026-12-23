import React, { Component } from "react";

class Song extends Component {
    render() {
        return(
            <div className="cancion">
                <h2 className="titulo">{this.props.titulo}</h2>
                <p className="artista">{this.props.artista}</p>
                <p className="album">{this.props.album}</p>
                <p className="duracion">{this.props.duracion}</p>
            </div>
        )
    }
}

export default Song;