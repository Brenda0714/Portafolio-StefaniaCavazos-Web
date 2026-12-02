export default function Hero({ title, text, stickers }) {
  return (
    <header className="hero">
      <div className="blob" aria-hidden="true" />
      <h1>
        {title.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>
      <p>{text}</p>
      <ul className="stickers">
        {stickers.map((s) => (
          <li className="sticker" key={s}>{s}</li>
        ))}
      </ul>
    </header>
  );
}
