import React, { Suspense, useMemo, useState } from "react";

const HomeApp = React.lazy(() => import("mf_home/HomeApp"));
const AuthApp = React.lazy(() => import("mf_auth/AuthApp"));
const PerfilApp = React.lazy(() => import("mf_perfil/PerfilApp"));
const DashboardApp = React.lazy(() => import("mf_dashboard/DashboardApp"));

const estilos = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 15% 10%, rgba(124,58,237,0.22), transparent 60%)," +
      "radial-gradient(1200px 600px at 85% 40%, rgba(34,197,94,0.16), transparent 60%)," +
      "linear-gradient(180deg, #070A12 0%, #0B1020 100%)",
    color: "rgba(255,255,255,0.92)",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial',
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: 18,
  },
  nav: {
    position: "sticky",
    top: 12,
    zIndex: 10,
    borderRadius: 18,
    padding: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  brand: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    lineHeight: 1.1,
  },
  brandTitle: { margin: 0, fontSize: 16, letterSpacing: 0.3 },
  brandSub: { margin: 0, fontSize: 12, color: "rgba(255,255,255,0.65)" },
  navRight: { display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" },
  btn: {
    borderRadius: 14,
    padding: "10px 12px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.92)",
    cursor: "pointer",
    transition: "transform 120ms ease, background 120ms ease, border 120ms ease",
    fontSize: 13,
  },
  btnActive: {
    background: "rgba(124,58,237,0.22)",
    border: "1px solid rgba(124,58,237,0.5)",
  },
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: 14,
    marginTop: 14,
  },
  card: {
    borderRadius: 18,
    padding: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  },
  cardTitle: { margin: 0, fontSize: 14, color: "rgba(255,255,255,0.85)" },
  cardSub: { margin: "8px 0 0 0", fontSize: 12, color: "rgba(255,255,255,0.65)" },
  statusRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 10,
    flexWrap: "wrap",
  },
  pill: {
    padding: "7px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.72)",
    fontSize: 12,
  },
  content: {
    borderRadius: 18,
    padding: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.04)",
  },
  loader: {
    padding: 18,
    borderRadius: 14,
    border: "1px dashed rgba(255,255,255,0.18)",
    color: "rgba(255,255,255,0.75)",
  },
  footer: {
    marginTop: 14,
    color: "rgba(255,255,255,0.55)",
    fontSize: 12,
    textAlign: "center",
  },
};

function BotonNav({ activo, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{ ...estilos.btn, ...(activo ? estilos.btnActive : {}) }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [vista, setVista] = useState("home");

  const Componente = useMemo(() => {
    switch (vista) {
      case "auth":
        return AuthApp;
      case "perfil":
        return PerfilApp;
      case "dashboard":
        return DashboardApp;
      case "home":
      default:
        return HomeApp;
    }
  }, [vista]);

    const labelVista = useMemo(() => {
    switch (vista) {
      case "auth":
        return "mf-auth";
      case "perfil":
        return "mf-perfil";
      case "dashboard":
        return "mf-dashboard";
      case "home":
      default:
        return "mf-home";
    }
  }, [vista])
  return (
    <div style={estilos.page}>
      <div style={estilos.container}>
        <header style={estilos.nav}>
          <div style={estilos.brand}>
            <h1 style={estilos.brandTitle}>🧩 Shell</h1>
            <p style={estilos.brandSub}>Orquestador de Micro Frontends (Module Federation)</p>
          </div>

          <nav style={estilos.navRight}>
            <BotonNav activo={vista === "home"} onClick={() => setVista("home")}>
              🏠 Home
            </BotonNav>
            <BotonNav activo={vista === "auth"} onClick={() => setVista("auth")}>
              🔐 Auth
            </BotonNav>
            <BotonNav activo={vista === "perfil"} onClick={() => setVista("perfil")}>
              👤 Perfil
            </BotonNav>
            <BotonNav activo={vista === "dashboard"} onClick={() => setVista("dashboard")}>
              📊 Dashboard
            </BotonNav>
          </nav>
        </header>

        <section style={estilos.mainGrid}>


          <div style={estilos.content}>
            <Suspense fallback={<div style={estilos.loader}>Cargando microfrontend…</div>}>
              <Componente />
            </Suspense>
          </div>
        </section>

        <footer style={estilos.footer}>
          ROOT
        </footer>
      </div>
    </div>
  );
}
