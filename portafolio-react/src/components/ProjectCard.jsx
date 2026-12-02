function Board({ item }) {
  return (
    <figure className="fig">
      <figcaption>{item.caption}</figcaption>
      <div className="frame board">
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}

function Page({ item }) {
  return (
    <figure className="fig">
      <figcaption>{item.caption}</figcaption>
      <div className="frame page">
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}

function Shot({ item, onZoom }) {
  return (
    <figure className="fig">
      <figcaption>{item.caption}</figcaption>
      <button
        type="button"
        className="thumb"
        onClick={(e) => onZoom(item, e.currentTarget)}
        aria-label={`Ampliar: ${item.alt}`}
      >
        <img src={item.src} alt="" loading="lazy" decoding="async" />
      </button>
    </figure>
  );
}

export default function ProjectCard({ project, onZoom }) {
  const { theme, title, tags, description, boards, pages, shots, points, links } = project;
  const twoCols = boards.length > 1;

  return (
    <article className={`case theme-${theme}`}>
      <h3>{title}</h3>
      <ul className="tags">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>{description}</p>

      {boards.length > 0 && (
        <div className={`gallery boards${twoCols ? ' two' : ''}`}>
          {boards.map((b) => (
            <Board key={b.src} item={b} />
          ))}
        </div>
      )}

      {pages.length > 0 && (
        <>
          <div className="gallery pages">
            {pages.map((p) => (
              <Page key={p.src} item={p} />
            ))}
          </div>
          <p className="hint">Desliza dentro de cada pantalla para ver el diseño completo.</p>
        </>
      )}

      {shots.length > 0 && (
        <>
          <p className="hint">Toca una captura para verla completa.</p>
          <div className="gallery shots">
            {shots.map((s) => (
              <Shot key={s.src} item={s} onZoom={onZoom} />
            ))}
          </div>
        </>
      )}

      <ul className="points">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <div className="links">
        {links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        ))}
      </div>
    </article>
  );
}
