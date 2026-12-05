import  React, { useState } from 'react';
import Cabecalho from './components/Cabecalho.jsx';
import CartaoPerfil from './components/CartaoPerfil.jsx';
import Rodape from './components/Rodape.jsx';

const praticas = [
  { numero: '01', icone: 'bi-journal-heart', titulo: 'Escreva para se conhecer', descricao: 'Reserve alguns minutos para registrar pensamentos, aprendizados e coisas pelas quais você sente gratidão.' },
  { numero: '02', icone: 'bi-flower1', titulo: 'Respeite seu ritmo', descricao: 'Metas pequenas e possíveis ajudam a construir constância sem transformar a rotina em uma cobrança.' },
  { numero: '03', icone: 'bi-phone', titulo: 'Faça uma pausa', descricao: 'Afaste-se um pouco das telas, respire com calma e escolha uma atividade que ajude você a descansar.' }
];

function App() {
  const [concluidas, setConcluidas] = useState([]);
  const [nome, setNome] = useState('');
  const [intencao, setIntencao] = useState('');
  const [mensagem, setMensagem] = useState('');

  function alternarPratica(numero) {
    setConcluidas((atuais) => atuais.includes(numero)
      ? atuais.filter((item) => item !== numero)
      : [...atuais, numero]);
  }

  function salvarIntencao(event) {
    event.preventDefault();
    if (!nome.trim() || !intencao.trim()) {
      setMensagem('Preencha seu nome e sua intenção para continuar.');
      return;
    }
    setMensagem(`Obrigada, ${nome}! Sua intenção para hoje foi registrada nesta página.`);
    setNome('');
    setIntencao('');
  }

  return (
    <div className="site-shell">
      <Cabecalho />
      <main>
        <section className="hero-section" id="inicio">
          <div className="container py-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="eyebrow"><i className="bi bi-sun me-2"></i>UM PASSO DE CADA VEZ</span>
                <h1 className="hero-title mt-3">Seu caminho de crescimento começa <em>com você.</em></h1>
                <p className="hero-copy mt-4">Um espaço para cultivar o autoconhecimento, valorizar pequenas conquistas e construir uma rotina com mais intenção e gentileza.</p>
                <a className="btn btn-forest btn-lg mt-3" href="#praticas">Descobrir práticas <i className="bi bi-arrow-down-right ms-2"></i></a>
              </div>
              <div className="col-lg-5">
                <div className="hero-art">
                  <div className="sun-disc"></div>
                  <div className="quote-card">
                    <i className="bi bi-quote quote-icon"></i>
                    <p>“Florescer não é ter pressa. É respeitar o próprio tempo.”</p>
                    <span>LEMBRETE DO DIA</span>
                  </div>
                  <div className="art-leaf leaf-one"><i className="bi bi-flower2"></i></div>
                  <div className="art-leaf leaf-two"><i className="bi bi-stars"></i></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section py-5" id="sobre">
          <div className="container">
            <div className="section-heading text-center mx-auto">
              <span className="eyebrow">SOBRE O FLORESCER</span>
              <h2 className="section-title mt-2">Autoconhecimento sem fórmulas prontas</h2>
              <p className="muted-copy">Desenvolvimento pessoal é uma jornada individual. Aqui, a proposta é experimentar hábitos simples, refletir sobre suas escolhas e reconhecer que cada pessoa tem seu próprio ritmo.</p>
            </div>
            <div className="row justify-content-center mt-4">
              <div className="col-lg-7 d-flex justify-content-center"><CartaoPerfil /></div>
            </div>
            <div className="row g-4 mt-3">
              <div className="col-md-4"><div className="value-card h-100"><i className="bi bi-heart value-icon"></i><h3>Gentileza</h3><p>Troque a cobrança excessiva por atitudes mais acolhedoras consigo.</p></div></div>
              <div className="col-md-4"><div className="value-card h-100"><i className="bi bi-compass value-icon"></i><h3>Propósito</h3><p>Reflita sobre o que importa para você e escolha um pequeno próximo passo.</p></div></div>
              <div className="col-md-4"><div className="value-card h-100"><i className="bi bi-seedling value-icon"></i><h3>Constância</h3><p>Valorize o progresso possível, mesmo quando ele acontece devagar.</p></div></div>
            </div>
          </div>
        </section>

        <section className="practices-section py-5" id="praticas">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div><span className="eyebrow">IDEIAS PARA EXPERIMENTAR</span><h2 className="section-title mt-2 mb-0">Pequenas práticas, novos começos</h2></div>
              <span className="progress-note">{concluidas.length} de 3 concluídas</span>
            </div>
            <div className="row g-4">
              {praticas.map((pratica) => (
                <div className="col-md-4" key={pratica.numero}>
                  <div className={`practice-card h-100 ${concluidas.includes(pratica.numero) ? 'is-done' : ''}`}>
                    <div className="d-flex justify-content-between align-items-start"><span className="practice-number">{pratica.numero}</span><i className={`bi ${pratica.icone} practice-icon`}></i></div>
                    <h3 className="mt-4">{pratica.titulo}</h3><p>{pratica.descricao}</p>
                    <button className={`btn ${concluidas.includes(pratica.numero) ? 'btn-outline-success' : 'btn-soft'} mt-auto`} onClick={() => alternarPratica(pratica.numero)}>
                      {concluidas.includes(pratica.numero) ? 'Concluída ✓' : 'Marcar como feita'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="intention-section py-5" id="intencao">
          <div className="container"><div className="row justify-content-center"><div className="col-lg-8">
            <div className="intention-panel">
              <div className="text-center mb-4"><span className="eyebrow">UM MOMENTO DE REFLEXÃO</span><h2 className="section-title mt-2">Qual é sua intenção para hoje?</h2><p className="muted-copy">Escolha algo simples e realista para dedicar atenção no seu dia.</p></div>
              <form onSubmit={salvarIntencao}>
                <div className="mb-3"><label className="form-label" htmlFor="nome">Seu nome</label><input id="nome" className="form-control form-control-lg" value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Como podemos chamar você?" /></div>
                <div className="mb-3"><label className="form-label" htmlFor="intencao">Minha intenção</label><textarea id="intencao" className="form-control" rows="3" value={intencao} onChange={(event) => setIntencao(event.target.value)} placeholder="Ex.: separar um tempo para ler, organizar minhas tarefas..."></textarea></div>
                <button className="btn btn-forest w-100" type="submit">Registrar minha intenção</button>
                {mensagem && <div className="alert alert-success mt-3 mb-0" role="status">{mensagem}</div>}
              </form>
              <p className="small-note mt-3 mb-0">A informação fica apenas nesta demonstração e não é enviada para nenhum servidor.</p>
            </div>
          </div></div></div>
        </section>
      </main>
      <Rodape />
    </div>
  );
}
export default App;
