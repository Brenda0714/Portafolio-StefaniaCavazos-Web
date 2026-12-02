export default function About({ text, skills, certifications, languages }) {
  return (
    <section id="sobre-mi">
      <h2 className="title">Sobre mí</h2>
      <p className="lead">{text}</p>
      <div className="cols">
        {skills.map((g) => (
          <div className="box" key={g.title}>
            <h3>{g.title}</h3>
            <ul className="chips">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="box">
          <h3>Certificaciones</h3>
          {certifications.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
        <div className="box">
          <h3>Idiomas</h3>
          {languages.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
