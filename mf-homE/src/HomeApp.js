import React from "react";

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 16 },
  header: {
    padding: 22,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background:
      "linear-gradient(135deg, rgba(124,58,237,0.30), rgba(0,0,0,0.18))",
  },
  h1: { margin: 0, fontSize: 26 },
  p: { margin: "8px 0 0", color: "rgba(255,255,255,0.70)", fontSize: 13 },
  section: {
    padding: 16,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
  },
  h2: { margin: 0, fontSize: 16, color: "rgba(255,255,255,0.88)" },
  grid: {
    marginTop: 12,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 12,
  },
  card: {
    display: "flex",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.12)",
  },
  icon: { fontSize: 26 },
  cardTitle: { margin: 0, fontSize: 14 },
  cardDesc: { margin: "6px 0 10px", fontSize: 12, color: "rgba(255,255,255,0.65)" },
  badge: {
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    border: "1px solid rgba(34,197,94,0.35)",
    background: "rgba(34,197,94,0.15)",
    color: "rgba(167,243,208,0.95)",
  },
  list: { margin: "10px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8 },
  li: {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    fontSize: 12,
    color: "rgba(255,255,255,0.80)",
  },
  cta: {
    padding: 16,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "linear-gradient(135deg, rgba(34,197,94,0.18), rgba(0,0,0,0.20))",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
  },
  btn: {
    border: "1px solid rgba(34,197,94,0.35)",
    background: "rgba(34,197,94,0.75)",
    color: "#052e16",
    fontWeight: 700,
    padding: "10px 14px",
    borderRadius: 14,
    cursor: "pointer",
  },
};

export default function HomeApp() {
  const modulos = [
    { icon: "🔐", titulo: "Autenticación", desc: "Login, sesión, seguridad", estado: "Activo" },
    { icon: "👤", titulo: "Perfil", desc: "Datos y preferencias", estado: "Activo" },
    { icon: "📊", titulo: "Dashboard", desc: "KPIs y métricas", estado: "Activo" },
  ];

  const actividad = [
    "Shell iniciado correctamente",
    "mf-home cargado",
    "mf-auth disponible",
    "mf-perfil disponible",
    "mf-dashboard disponible",
  ];

  return (
    <div style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.h1}>🏠 MicroFE: Home</h1>
        <p style={styles.p}>Punto de entrada al ecosistema de Micro Frontends</p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.h2}>🧩 Módulos disponibles</h2>
        <div style={styles.grid}>
          {modulos.map((m) => (
            <div key={m.titulo} style={styles.card}>
              <div style={styles.icon}>{m.icon}</div>
              <div>
                <h3 style={styles.cardTitle}>{m.titulo}</h3>
                <p style={styles.cardDesc}>{m.desc}</p>
                <span style={styles.badge}>{m.estado}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.h2}>🕒 Actividad reciente</h2>
        <ul style={styles.list}>
          {actividad.map((a, i) => (
            <li key={i} style={styles.li}>{a}</li>
          ))}
        </ul>
      </section>

      <section style={styles.cta}>
        <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 13 }}>
          Todo listo para seguir construyendo 🚀
        </span>
        <button style={styles.btn}>Explorar</button>
      </section>
    </div>
  );
}
