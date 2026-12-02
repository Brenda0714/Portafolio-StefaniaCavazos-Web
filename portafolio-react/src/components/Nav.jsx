export default function Nav({ name }) {
  return (
    <nav className="nav" aria-label="Principal">
      <b>{name}</b>
      <div>
        <a className="hide-sm" href="#proyectos">Proyectos</a>
        <a className="hide-sm" href="#sobre-mi">Sobre mí</a>
        <a className="pill" href="#contacto">Contacto</a>
      </div>
    </nav>
  );
}
