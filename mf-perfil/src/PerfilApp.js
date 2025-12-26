import React, { useMemo, useState } from "react";

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 16 },

  header: {
    padding: 22,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background:
      "linear-gradient(135deg, rgba(139,92,246,0.26), rgba(0,0,0,0.18))",
  },
  h1: { margin: 0, fontSize: 26 },
  p: { margin: "8px 0 0", color: "rgba(255,255,255,0.70)", fontSize: 13 },

  section: {
    padding: 18,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
  },

  row: { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.14)",
    background:
      "radial-gradient(120px 60px at 30% 30%, rgba(139,92,246,0.35), rgba(0,0,0,0.35))",
    display: "grid",
    placeItems: "center",
    fontSize: 26,
  },

  title: { margin: 0, fontSize: 16, color: "rgba(255,255,255,0.9)" },
  sub: { margin: "6px 0 0", fontSize: 12, color: "rgba(255,255,255,0.65)" },

  grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 12,
    marginTop: 12,
  },

  field: { display: "flex", flexDirection: "column", gap: 8 },
  label: { fontSize: 12, color: "rgba(255,255,255,0.72)" },
  input: {
    padding: "12px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.92)",
    outline: "none",
  },

  badges: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 },
  badge: {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.75)",
  },
  badgeOk: {
    border: "1px solid rgba(34,197,94,0.35)",
    background: "rgba(34,197,94,0.12)",
    color: "rgba(167,243,208,0.95)",
  },

  miniGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 12,
    marginTop: 12,
  },
  stat: {
    padding: 14,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.14)",
  },
  statK: { fontSize: 12, color: "rgba(255,255,255,0.65)" },
  statV: { marginTop: 6, fontSize: 14, color: "rgba(255,255,255,0.88)" },

  list: { margin: "10px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8 },
  li: {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(255,255,255,0.04)",
    fontSize: 12,
    color: "rgba(255,255,255,0.80)",
    display: "flex",
    justifyContent: "space-between",
    gap: 10,
  },
  liMuted: { color: "rgba(255,255,255,0.6)" },

  actions: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 },
  btnPrimary: {
    padding: "11px 14px",
    borderRadius: 14,
    border: "1px solid rgba(139,92,246,0.55)",
    background: "rgba(139,92,246,0.78)",
    color: "#120826",
    fontWeight: 800,
    cursor: "pointer",
  },
  btnGhost: {
    padding: "11px 14px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 700,
    cursor: "pointer",
  },

  toastOk: {
    border: "1px solid rgba(34,197,94,0.35)",
    background: "rgba(34,197,94,0.12)",
    color: "rgba(167,243,208,0.95)",
    padding: "10px 12px",
    borderRadius: 14,
    fontSize: 12,
    marginTop: 12,
  },
};

export default function PerfilApp() {
  const [nombre, setNombre] = useState("Javier Huertas");
  const [correo, setCorreo] = useState("javier@correo.com");
  const [rol, setRol] = useState("Admin");
  const [zona, setZona] = useState("America/Lima");
  const [bio, setBio] = useState("Cloud + Microfrontends + Java/Spring Boot.");
  const [notifs, setNotifs] = useState(true);
  const [tema, setTema] = useState("Oscuro");
  const [mensaje, setMensaje] = useState("");

  const iniciales = useMemo(() => {
    const parts = nombre.trim().split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] ?? "U";
    const b = parts[1]?.[0] ?? "";
    return (a + b).toUpperCase();
  }, [nombre]);

  const guardar = () => {
    setMensaje("✅ Perfil guardado (mock). Luego lo conectas a tu backend.");
    setTimeout(() => setMensaje(""), 2500);
  };

  const reset = () => {
    setNombre("Javier Huertas");
    setCorreo("javier@correo.com");
    setRol("Admin");
    setZona("America/Lima");
    setBio("Cloud + Microfrontends + Java/Spring Boot.");
    setNotifs(true);
    setTema("Oscuro");
    setMensaje("");
  };

  const actividad = [
    { k: "Último login", v: "hoy 09:24" },
    { k: "Sesión", v: "activa" },
    { k: "Entorno", v: "dev" },
    { k: "Seguridad", v: "2FA pendiente" },
  ];

  return (
    <div style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.h1}>👤 MicroFE: Perfil</h1>
        <p style={styles.p}>
          Configura tu usuario, preferencias y resumen de actividad (mock).
        </p>
      </section>

      <section style={styles.section}>
        <div style={styles.row}>
          <div style={styles.avatar}>{iniciales}</div>
          <div>
            <h2 style={styles.title}>{nombre}</h2>
            <p style={styles.sub}>
              {correo} • Rol: <b>{rol}</b> • Zona: <b>{zona}</b>
            </p>

            <div style={styles.badges}>
              <span style={{ ...styles.badge, ...styles.badgeOk }}>Activo</span>
              <span style={styles.badge}>Tema: {tema}</span>
              <span style={styles.badge}>Notifs: {notifs ? "ON" : "OFF"}</span>
            </div>
          </div>
        </div>

        <div style={styles.grid2}>
          <div style={styles.field}>
            <span style={styles.label}>Nombre</span>
            <input
              style={styles.input}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
            />
          </div>

          <div style={styles.field}>
            <span style={styles.label}>Correo</span>
            <input
              style={styles.input}
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="correo@dominio.com"
              type="email"
            />
          </div>

          <div style={styles.field}>
            <span style={styles.label}>Rol</span>
            <input
              style={styles.input}
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              placeholder="Admin / User / Viewer"
            />
          </div>

          <div style={styles.field}>
            <span style={styles.label}>Zona horaria</span>
            <input
              style={styles.input}
              value={zona}
              onChange={(e) => setZona(e.target.value)}
              placeholder="America/Lima"
            />
          </div>

          <div style={{ ...styles.field, gridColumn: "1 / -1" }}>
            <span style={styles.label}>Bio</span>
            <textarea
              style={{ ...styles.input, minHeight: 90, resize: "vertical" }}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Cuéntanos algo…"
            />
          </div>
        </div>

        <div style={styles.actions}>
          <button
            style={styles.btnGhost}
            type="button"
            onClick={() => setNotifs((v) => !v)}
          >
            {notifs ? "🔔 Notificaciones: ON" : "🔕 Notificaciones: OFF"}
          </button>

          <button
            style={styles.btnGhost}
            type="button"
            onClick={() => setTema((t) => (t === "Oscuro" ? "Claro" : "Oscuro"))}
          >
            🎨 Tema: {tema}
          </button>

          <button style={styles.btnPrimary} type="button" onClick={guardar}>
            Guardar cambios
          </button>

          <button style={styles.btnGhost} type="button" onClick={reset}>
            Reset
          </button>
        </div>

        {mensaje && <div style={styles.toastOk}>{mensaje}</div>}
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>🕒 Actividad reciente</h2>
        <div style={styles.miniGrid}>
          {actividad.map((a) => (
            <div key={a.k} style={styles.stat}>
              <div style={styles.statK}>{a.k}</div>
              <div style={styles.statV}>{a.v}</div>
            </div>
          ))}
        </div>

        <ul style={styles.list}>
          <li style={styles.li}>
            <span>Preferencias actualizadas</span>
            <span style={styles.liMuted}>hace 2 días</span>
          </li>
          <li style={styles.li}>
            <span>Cambio de contraseña</span>
            <span style={styles.liMuted}>hace 1 semana</span>
          </li>
          <li style={styles.li}>
            <span>Nuevo dispositivo detectado</span>
            <span style={styles.liMuted}>hace 2 semanas</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
