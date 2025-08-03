function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="mario-rossi-card.jpg" alt="Mario Rossi" />;
}

function Intro() {
  return (
    <div className="intro">
      <h1>Mario Rossi</h1>
      <p>
        Ciao! Sono Mario, uno sviluppatore web appassionato di React, JavaScript e
        nuove tecnologie frontend.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="React" emoji="⚛️" color="blue" />
      <Skill skill="HTML + CSS" emoji="🌐" color="orange" />
      <Skill skill="Svelte" emoji="👶" color="red" />
      <Skill skill="JavaScript" emoji="✨" color="yellow" />
    </div>
  );
}

function Skill({ skill, emoji, color }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{emoji}</span> {skill}
    </div>
  );
}

export default App;
