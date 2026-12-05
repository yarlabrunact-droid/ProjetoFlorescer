import React from 'react';
function Cabecalho() {
  return (
    <header className="main-header">
      <nav className="navbar navbar-expand-lg container py-3" aria-label="Navegação principal">
        <a className="navbar-brand brand-mark" href="#inicio">
          <span className="brand-icon"><i className="bi bi-flower1"></i></span>
          florescer<span className="brand-period">.</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal" aria-controls="menuPrincipal"
          aria-expanded="false" aria-label="Abrir menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            <li className="nav-item"><a className="nav-link" href="#inicio">Início</a></li>
            <li className="nav-item"><a className="nav-link" href="#sobre">Sobre</a></li>
            <li className="nav-item"><a className="nav-link" href="#praticas">Práticas</a></li>
            <li className="nav-item"><a className="nav-link nav-cta" href="#intencao">Minha intenção</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
export default Cabecalho;
