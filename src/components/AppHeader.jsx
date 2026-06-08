import gameMark from "../assets/logo.png";

export function AppHeader({ title, onNavigateHome }) {
  return (
    <header className="app-header">
      <button className="brand" type="button" onClick={onNavigateHome}>
        <img src={gameMark} alt="" className="brand-mark" />
        <span>{title}</span>
      </button>
    </header>
  );
}
