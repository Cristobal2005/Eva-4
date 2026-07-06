import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ListaItems from "./components/ListaItems";
import DetalleItem from "./components/DetalleItem";
import { listaPersonajes } from "./personajes";

function App() {
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(() => {
    const guardado = localStorage.getItem("personaje_guardado");
    return guardado ? JSON.parse(guardado) : listaPersonajes[0];
  });

  const manejarSeleccion = (personaje) => {
    setPersonajeSeleccionado(personaje);
    localStorage.setItem("personaje_guardado", JSON.stringify(personaje));
  };

  return (
    <div className="bg-black min-vh-100 text-white d-flex flex-column" style={{ fontFamily: 'sans-serif' }}>
      <Header />
      
      <main className="container my-5 flex-grow-1">
        
        
        <div 
          className="p-4 mb-5 text-start bg-dark rounded border border-secondary border-opacity-25 shadow-sm"
          style={{ backgroundColor: '#121416' }}
        >
          <h4 className="text-warning fw-bold mb-2"> Resumen del Informe Técnico</h4>
          <p className="text-secondary mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
            <strong>Left 4 Dead 2</strong> Left 4 Dead 2 es un videojuego cooperativo de supervivencia ante un apocalipsis zombi. A continuación, se presentan los expedientes de sus personajes principales divididos entre sobrevivientes e infectados: 
           <p>
            </p> <strong>Sobrevivientes</strong>, un grupo de cuatro humanos inmunes que intentan alcanzar los puntos de evacuación, 
            y las mutaciones biológicas conocidas como <strong>Infectados Especiales</strong>, amenazas de alta prioridad identificadas en el área de operaciones.
          </p>
        </div>

        
        <ListaItems 
          personajes={listaPersonajes} 
          onSeleccionar={manejarSeleccion} 
        />
        
        
        <DetalleItem  personaje={personajeSeleccionado} />
      </main>

      <Footer />
    </div>
  );
}

export default App;