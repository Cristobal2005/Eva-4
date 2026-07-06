import React from 'react';

function DetalleItem({ personaje }) {
  if (!personaje) return null;

  const esHumano = personaje.categoria === "Sobreviviente";

  return (
    <div 
      className={`card mt-5 border-0 shadow-lg ${esHumano ? 'bg-opacity-10 bg-success border-start border-success' : 'bg-opacity-10 bg-danger border-start border-danger'}`}
      style={{ 
        borderRadius: '16px', 
        backgroundColor: '#161a1d',
        borderLeftWidth: '6px' 
      }}
    >
      <div className="row g-0 p-4 align-items-center">
        <div className="col-md-4 text-center mb-3 mb-md-0">
          <img 
            src={personaje.imagen} 
            alt={personaje.nombre} 
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: '220px', objectFit: 'cover', borderRadius: '12px' }}
          />
        </div>
        
        <div className="col-md-8 text-start ps-md-4">
          <span className={`badge mb-2 ${esHumano ? 'bg-success' : 'bg-danger'}`}>
            EXPEDIENTE OFICIAL DE CAMPAÑA
          </span>
          <h2 className="fw-bold text-white mb-3">{personaje.nombre}</h2>
          
          <div className="row bg-black bg-opacity-40 rounded p-3 mb-3 mx-0 border border-secondary border-opacity-25">
            <div className="col-sm-6 mb-2 mb-sm-0">
              <span className="text-secondary d-block small">ESTADO DE SALUD</span>
              <strong className={esHumano ? 'text-success' : 'text-danger'}>
                {personaje.salud} HP
              </strong>
            </div>
            <div className="col-sm-6">
              <span className="text-secondary d-block small">EQUIPAMIENTO / CAPACIDAD</span>
              <strong className="text-info">{personaje.arma_ataque}</strong>
            </div>
          </div>

          <div className="p-3 bg-dark rounded" style={{ borderLeft: '3px solid #6c757d' }}>
            <p className="mb-0 text-warning fst-italic" style={{ fontSize: '0.95rem' }}>
              "{personaje.frase}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalleItem;