import React, { useMemo, useState } from "react";

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 16 },

  header: {
    padding: 22,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background:
      "linear-gradient(135deg, rgba(245,158,11,0.22), rgba(0,0,0,0.18))",
  },
  h1: { margin: 0, fontSize: 26 },
  p: { margin: "8px 0 0", color: "rgba(255,255,255,0.70)", fontSize: 13 },

  card: {
    padding: 18,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 12,
  },

  field: { display: "flex", flexDirection: "column", gap: 8 },
  label: { fontSize: 12, color: "rgba(255,255,255,0.75)" },
  input: {
    padding: "12px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.92)",
    outline: "none",
  },

  row: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },

  btnPrimary: {
    padding: "11px 14px",
    borderRadius: 14,
    border: "1px solid rgba(245,158,11,0.45)",
    background: "rgba(245,158,11,0.78)",
    color: "#1F1300",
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

  badge: {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.75)",
  },

  note: {
    marginTop: 10,
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
    lineHeight: 1.4,
  },

  toastOk: {
    border: "1px solid rgba(34,197,94,0.35)",
    background: "rgba(34,197,94,0.12)",
    color: "rgba(167,243,208,0.95)",
    padding: "10px 12px",
    borderRadius: 14,
    fontSize: 12,
  },
  toastErr: {
    border: "1px solid rgba(239,68,68,0.35)",
    background: "rgba(239,68,68,0.12)",
    color: "rgba(254,202,202,0.95)",
    padding: "10px 12px",
    borderRadius: 14,
    fontSize: 12,
  },
};

export default function AuthApp() {
  const [modo, setModo] = useState("login"); // login | register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [recordar, setRecordar] = useState(true);
  const [estado, setEstado] = useState({ tipo: "idle", msg: "" }); // idle | ok | err

  const titulo = useMemo(
    () => (modo === "login" ? "Iniciar sesión" : "Crear cuenta"),
    [modo]
  );

  const limpiar = () => {
    setEmail("");
    setPassword("");
    setConfirm("");
    setEstado({ tipo: "idle", msg: "" });
  };

  const validar = () => {
    if (!email.trim()) return "El email es obligatorio.";
    if (!password.trim()) return "La contraseña es obligatoria.";
    if (password.length < 6) return "La contraseña debe tener al menos 6 caracteres.";
    if (modo === "register" && password !== confirm) return "Las contraseñas no coinciden.";
    return null;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const error = validar();
    if (error) {
      setEstado({ tipo: "err", msg: error });
      return;
    }

    // Simulación (sin backend)
    setEstado({
      tipo: "ok",
      msg:
        modo === "login"
          ? `✅ Sesión iniciada (mock) para: ${email}`
          : `✅ Usuario creado (mock) para: ${email}`,
    });
  };

  return (
    <div style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.h1}>🔐 MicroFE: Auth</h1>
        <p style={styles.p}>
          Pantalla de autenticación (mock) — lista para conectar con backend cuando quieras.
        </p>
      </section>

      <section style={styles.card}>
        <div style={styles.row}>
          <span style={styles.badge}>Modo: <b>{modo}</b></span>
          <span style={styles.badge}>Recordar: <b>{recordar ? "sí" : "no"}</b></span>
        </div>

        <div style={{ height: 12 }} />

        <div style={styles.row}>
          <button
            style={modo === "login" ? styles.btnPrimary : styles.btnGhost}
            onClick={() => {
              setModo("login");
              limpiar();
            }}
            type="button"
          >
            Entrar
          </button>
          <button
            style={modo === "register" ? styles.btnPrimary : styles.btnGhost}
            onClick={() => {
              setModo("register");
              limpiar();
            }}
            type="button"
          >
            Registrarme
          </button>
          <button style={styles.btnGhost} onClick={limpiar} type="button">
            Limpiar
          </button>
        </div>

        <div style={{ height: 14 }} />

        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 16, color: "rgba(255,255,255,0.88)" }}>
            {titulo}
          </h2>

          <div style={styles.grid}>
            <div style={styles.field}>
              <span style={styles.label}>Email</span>
              <input
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@dominio.com"
                type="email"
              />
            </div>

            <div style={styles.field}>
              <span style={styles.label}>Contraseña</span>
              <input
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
              />
            </div>

            {modo === "register" && (
              <div style={styles.field}>
                <span style={styles.label}>Confirmar contraseña</span>
                <input
                  style={styles.input}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            )}
          </div>

          <div style={styles.row}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={recordar}
                onChange={(e) => setRecordar(e.target.checked)}
              />
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>
                Recordarme
              </span>
            </label>

            <span style={{ flex: 1 }} />

            <button style={styles.btnPrimary} type="submit">
              {modo === "login" ? "Entrar" : "Crear cuenta"}
            </button>
          </div>

          {estado.tipo === "ok" && <div style={styles.toastOk}>{estado.msg}</div>}
          {estado.tipo === "err" && <div style={styles.toastErr}>{estado.msg}</div>}

          <p style={styles.note}>
            🔎 Esto es <b>frontend puro</b>. Luego lo conectas a tu backend (Spring Boot, Cognito,
            o lo que quieras). Por ahora solo valida y simula éxito/error.
          </p>
        </form>
      </section>
    </div>
  );
}

