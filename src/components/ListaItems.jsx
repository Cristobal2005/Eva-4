import React from 'react';
import ItemCard from './ItemCard';

function ListaItems({ personajes, onSeleccionar }) {
  if (!personajes) return <p className="text-white">Cargando datos de campaña...</p>;

  const sobrevivientes = personajes.filter(p => p.categoria === "Sobreviviente");
  const infectados = personajes.filter(p => p.categoria === "Infectado");

  return (
    <div className="container px-0">
      <h3 className="text-success border-bottom border-success pb-2 mb-4 text-start fw-bold">
        🛡️ Sobrevivientes
      </h3>
      <div className="row mb-5">
        {sobrevivientes.map(p => (
          <ItemCard 
            key={p.id} 
            personaje={p} 
            onSeleccionar={onSeleccionar} 
          />
        ))}
      </div>

      <h3 className="text-danger border-bottom border-danger pb-2 mb-4 text-start fw-bold">
        ☣️ Infectados en el Área
      </h3>
      <div className="row">
        {infectados.map(p => (
          <ItemCard 
            key={p.id} 
            personaje={p} 
            onSeleccionar={onSeleccionar} 
          />
        ))}
      </div>
    </div>
  );
}

export default ListaItems;