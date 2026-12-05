import React from 'react';  
function CartaoPerfil() {
  return (
    <article className="profile-card">
      <div className="profile-top">
        <div className="profile-avatar"><i className="bi bi-person-heart"></i></div>
        <span className="profile-tag">SUA JORNADA</span>
      </div>
      <h2>Um pouco sobre você</h2>
      <p>
        Cada pessoa carrega experiências, sonhos e possibilidades. Use este espaço
        como um convite para reconhecer suas qualidades e perceber o que deseja cultivar.
      </p>
      <div className="profile-divider"></div>
      <div className="profile-detail"><i className="bi bi-check2-circle"></i><span>Reconheça suas conquistas</span></div>
      <div className="profile-detail"><i className="bi bi-chat-heart"></i><span>Respeite seus sentimentos</span></div>
      <div className="profile-detail"><i className="bi bi-stars"></i><span>Continue aprendendo</span></div>
      <a href="#intencao" className="btn btn-forest w-100 mt-3">Começar minha reflexão</a>
    </article>
  );
}
export default CartaoPerfil;
