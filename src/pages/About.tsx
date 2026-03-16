export function About() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', color: '#fff', lineHeight: '1.7' }}>
      <h1>Sobre o WKList</h1>

      <p>
        O WKList é uma <strong>Proof of Concept (PoC)</strong> desenvolvida por <strong>Eduardo Costa Silva</strong>,
        estudante de Análise e Desenvolvimento de Sistemas na PUC Minas.
      </p>

      <p>
        A ideia é simples: uma lista de exercícios com temporizador por série, tudo salvo localmente no
        navegador. Nada de back-end, nada de login — só o essencial funcionando bem.
      </p>

      <h2 style={{ marginTop: '28px' }}>Por que esse projeto existe?</h2>
      <p>
        Minha stack principal é <strong>C# (.NET)</strong> e <strong>JavaScript</strong>, com experiência em
        projetos fullstack e cultura DevOps. O WKList nasceu como campo de prática para <strong>React + TypeScript</strong> —
        explorar componentes, estado global, roteamento e persistência com <code>localStorage</code> de forma aplicada,
        não só em tutoriais.
      </p>
      <p>
        É também uma demonstração de que consigo ir da ideia ao produto funcional com autonomia,
        mesmo em tecnologias que estou aprendendo.
      </p>

      <h2 style={{ marginTop: '28px' }}>O que foi construído</h2>
      <ul style={{ paddingLeft: '20px' }}>
        <li>CRUD de exercícios com persistência via <code>localStorage</code></li>
        <li>Temporizador de contagem regressiva por exercício</li>
        <li>Configuração e acúmulo de tempo total por série</li>
        <li>Roteamento com React Router</li>
        <li>Tipagem completa com TypeScript</li>
      </ul>

      <h2 style={{ marginTop: '28px' }}>Sobre o Desenvolvedor</h2>
      <p>
        Certificado pela <strong>Red Hat Academy</strong> em Linux, Ansible e OpenShift AI. Experiência com
        Scrum em projetos acadêmicos de ciclo completo — da prototipação no Figma até a entrega.
        Inglês avançado com foco em documentação técnica.
      </p>
      <p>
        Se quiser ver mais projetos ou entrar em contato:
      </p>
      <ul style={{ paddingLeft: '20px' }}>
        <li><a href="https://github.com/Eduard0-code" target="_blank" rel="noreferrer" style={{ color: '#4ade80' }}>github.com/Eduard0-code</a></li>
        <li><a href="https://www.linkedin.com/in/eduardo-silva-322753172/" target="_blank" rel="noreferrer" style={{ color: '#4ade80' }}>linkedin.com/in/eduardo-costa</a></li>
      </ul>
    </div>
  )
}

export default About