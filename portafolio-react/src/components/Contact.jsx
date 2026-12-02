export default function Contact({ title, links }) {
  return (
    <section className="contact" id="contacto">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="links">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
