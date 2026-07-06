import React from 'react';

function Header() {
  return (
    <header className="bg-dark text-white py-5 mb-4 text-center border-bottom border-danger">
      <div className="container">
        <h1 className="fw-bold text-danger text-uppercase" style={{ letterSpacing: '2px' }}>
          ☣️ Panel de Campaña: Left 4 Dead 2
        </h1>
        <p className="lead text-secondary mb-0">
          Revisa los expedientes técnicos de los sobrevivientes y las mutaciones de infectados especiales.
        </p>
      </div>
    </header>
  );
}

export default Header;