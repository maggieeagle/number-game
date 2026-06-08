const menuItems = [
  {
    page: "game",
    titleKey: "game",
  },
  {
    page: "results",
    titleKey: "records",
  },
  {
    page: "settings",
    titleKey: "options",
  },
];

export function HomePage({ t, onNavigate }) {
  return (
    <section className="home-layout" aria-label={t.home}>
      <div className="menu-grid" aria-label={t.home}>
        {menuItems.map((item) => (
          <button
            className="menu-card"
            key={item.page}
            type="button"
            onClick={() => onNavigate(item.page)}
          >
            <span>{t[item.titleKey]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
