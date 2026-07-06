import React from 'react';

function ItemCard({ personaje, onSeleccionar }) {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div 
        className="card h-100 bg-dark text-white border-0 shadow" 
        style={{ borderRadius: '12px', overflow: 'hidden' }}
      >
        <img 
          src={personaje.imagen} 
          className="card-img-top" 
          alt={personaje.nombre} 
          style={{ height: '160px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column text-start p-3">
          <h5 className="card-title fw-bold mb-1">{personaje.nombre}</h5>
          
          <span className={`badge mb-3 d-inline-block ${personaje.categoria === 'Sobreviviente' ? 'bg-success' : 'bg-danger'}`} style={{ width: 'fit-content', fontSize: '0.75rem' }}>
            {personaje.categoria}
          </span>
          
          <p className="card-text text-secondary small mb-4" style={{ color: '#b0b0b0', fontSize: '0.85rem', lineHeight: '1.4' }}>
            {personaje.descripcion}
          </p>
          
          <button 
            className="btn btn-link text-info fw-bold p-0 text-decoration-none mt-auto text-start bg-transparent border-0"
            style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}
            onClick={() => onSeleccionar(personaje)}
          >
            MOSTRAR MÁS →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;