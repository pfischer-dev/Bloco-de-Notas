import { Header } from "./components/Header";
import { Note } from "./components/Note"
import { Footer } from "./components/Footer";
import { CreateArea } from "./components/CreateArea";
import { useState } from "react";

export function App(props) {
  const [ listNota, setListNota ] = useState([]);

  function addNota(nota) {
    setListNota((prevListNota) => {
      return [...prevListNota, nota ]
    })
  }

  function deleteNota(id) {
    setListNota((prevListNota) => {
      return prevListNota.filter((itemNota, index) => {
        return index !== id;
      })
    }) 
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNota} />
      {listNota.map((itemNota, index) => {
        return (
          <Note 
            key={index} 
            id={index}
            title={itemNota.title} 
            content={itemNota.content}
            onAdd={addNota}
            onDelete={deleteNota}
          /> 
        )
      })}
      
      <Footer />
    </div>
  )
}
