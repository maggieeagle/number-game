export function PageShell({ children, theme = "light" }) {
  return (
    <div className="page-shell" data-theme={theme}>
      {children}
    </div>
  );
}
