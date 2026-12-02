import { useCallback, useRef, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Lightbox from './components/Lightbox.jsx';
import { profile } from './data/profile.js';
import { projects } from './data/projects.js';

export default function App() {
  const [zoomed, setZoomed] = useState(null);
  const opener = useRef(null);

  const openZoom = useCallback((item, trigger) => {
    opener.current = trigger;
    setZoomed(item);
  }, []);

  const closeZoom = useCallback(() => {
    setZoomed(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <div className="wrap">
        <Nav name={profile.name} />
        <Hero title={profile.heroTitle} text={profile.heroText} stickers={profile.stickers} />

        <main>
          <h2 className="title" id="proyectos">
            Cuatro proyectos, del boceto al código
          </h2>
          <p className="lead">
            En cada caso muestro cómo pasé de la idea al wireframe, de ahí al prototipo en Figma y finalmente al sitio
            funcionando.
          </p>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onZoom={openZoom} />
          ))}

          <About
            text={profile.about}
            skills={profile.skills}
            certifications={profile.certifications}
            languages={profile.languages}
          />
        </main>
      </div>

      <Contact title={profile.contactTitle} links={profile.contact} />
      <footer className="footer">
        © {new Date().getFullYear()} {profile.fullName} · {profile.location}
      </footer>

      <Lightbox item={zoomed} onClose={closeZoom} />
    </>
  );
}
