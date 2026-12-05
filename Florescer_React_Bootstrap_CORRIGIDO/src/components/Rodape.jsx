import React from 'react';
function Rodape() {
  return (
    <footer className="site-footer">
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <a className="footer-brand" href="#inicio">florescer<span>.</span></a>
          <p className="mb-0 footer-copy">Crescer também é aprender a respeitar o próprio tempo.</p>
          <a className="back-top" href="#inicio">Voltar ao início ↑</a>
        </div>
        <div className="footer-line mt-4 pt-3">
          <small>© 2026 Florescer — Projeto acadêmico desenvolvido com React e Bootstrap.</small>
        </div>
      </div>
    </footer>
  );
}
export default Rodape;
