import React, { useMemo, useState } from "react";

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 16 },

  header: {
    padding: 22,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background:
      "linear-gradient(135deg, rgba(59,130,246,0.26), rgba(0,0,0,0.18))",
  },
  h1: { margin: 0, fontSize: 26 },
  p: { margin: "8px 0 0", color: "rgba(255,255,255,0.70)", fontSize: 13 },

  section: {
    padding: 18,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
  },

  title: { margin: 0, fontSize: 16, color: "rgba(255,255,255,0.9)" },
  sub: { margin: "8px 0 0", fontSize: 12, color: "rgba(255,255,255,0.65)" },

  row: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },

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
  badgeWarn: {
    border: "1px solid rgba(245,158,11,0.35)",
    background: "rgba(245,158,11,0.12)",
    color: "rgba(254,215,170,0.95)",
  },

  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 12,
    marginTop: 12,
  },
  kpi: {
    padding: 14,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.14)",
  },
  kpiK: { fontSize: 12, color: "rgba(255,255,255,0.65)" },
  kpiV: { marginTop: 6, fontSize: 18, color: "rgba(255,255,255,0.92)", fontWeight: 900 },
  kpiS: { marginTop: 6, fontSize: 12, color: "rgba(255,255,255,0.65)" },

  controls: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginTop: 12,
    alignItems: "center",
  },
  input: {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.92)",
    outline: "none",
    minWidth: 220,
  },
  select: {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.18)",
    color: "rgba(255,255,255,0.92)",
    outline: "none",
  },
  btnGhost: {
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 700,
    cursor: "pointer",
  },

  tableWrap: {
    marginTop: 12,
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.10)",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    fontSize: 12,
    padding: "12px 12px",
    background: "rgba(0,0,0,0.25)",
    color: "rgba(255,255,255,0.75)",
  },
  td: {
    fontSize: 12,
    padding: "12px 12px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.82)",
  },

  statusPill: (tipo) => {
    const base = {
      display: "inline-block",
      padding: "5px 10px",
      borderRadius: 999,
      fontSize: 12,
      border: "1px solid rgba(255,255,255,0.12)",
      background: "rgba(0,0,0,0.18)",
      color: "rgba(255,255,255,0.75)",
    };
    if (tipo === "OK") return { ...base, ...styles.badgeOk };
    if (tipo === "WARN") return { ...base, ...styles.badgeWarn };
    return base;
  },

  bars: {
    marginTop: 12,
    display: "grid",
    gap: 10,
  },
  barRow: {
    display: "grid",
    gridTemplateColumns: "110px 1fr 60px",
    gap: 10,
    alignItems: "center",
  },
  barLabel: { fontSize: 12, color: "rgba(255,255,255,0.75)" },
  barBg: {
    height: 12,
    borderRadius: 999,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.10)",
    overflow: "hidden",
  },
  barFill: (pct) => ({
    height: "100%",
    width: `${pct}%`,
    borderRadius: 999,
    background: "linear-gradient(90deg, rgba(59,130,246,0.9), rgba(34,197,94,0.8))",
  }),
  barPct: { fontSize: 12, color: "rgba(255,255,255,0.70)", textAlign: "right" },
};

export default function DashboardApp() {
  const [filtro, setFiltro] = useState("");
  const [entorno, setEntorno] = useState("DEV"); // DEV | QA | PRD

  const incidentes = useMemo(
    () => [
      { id: "INC-1042", servicio: "Shell", severidad: "Baja", estado: "OK", when: "hoy 09:12" },
      { id: "INC-1043", servicio: "mf-auth", severidad: "Media", estado: "WARN", when: "hoy 10:03" },
      { id: "INC-1044", servicio: "mf-perfil", severidad: "Baja", estado: "OK", when: "ayer 18:20" },
      { id: "INC-1045", servicio: "mf-home", severidad: "Baja", estado: "OK", when: "ayer 13:44" },
    ],
    []
  );

  const filtrados = useMemo(() => {
    const q = filtro.trim().toLowerCase();
    return incidentes.filter((x) => {
      if (!q) return true;
      return (
        x.id.toLowerCase().includes(q) ||
        x.servicio.toLowerCase().includes(q) ||
        x.severidad.toLowerCase().includes(q) ||
        x.estado.toLowerCase().includes(q)
      );
    });
  }, [incidentes, filtro]);

  const kpis = useMemo(() => {
    const warn = filtrados.filter((x) => x.estado === "WARN").length;
    const ok = filtrados.filter((x) => x.estado === "OK").length;
    return {
      microfes: 4,
      entorno,
      incidents: filtrados.length,
      ok,
      warn,
      uptime: entorno === "PRD" ? "99.95%" : entorno === "QA" ? "99.5%" : "98.9%",
    };
  }, [filtrados, entorno]);

  const uso = useMemo(() => {
    // “fake chart” según entorno
    if (entorno === "PRD") return { Shell: 72, Auth: 64, Perfil: 58, Home: 61 };
    if (entorno === "QA") return { Shell: 55, Auth: 43, Perfil: 37, Home: 41 };
    return { Shell: 38, Auth: 22, Perfil: 18, Home: 24 };
  }, [entorno]);

  return (
    <div style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.h1}>📊 MicroFE: Dashboard</h1>
        <p style={styles.p}>
          KPIs del ecosistema, tabla de eventos e “insights” (mock) — listo para conectar a APIs.
        </p>
      </section>

      <section style={styles.section}>
        <div style={styles.row}>
          <span style={{ ...styles.badge, ...styles.badgeOk }}>Sistema: Healthy</span>
          <span style={styles.badge}>Entorno: <b>{entorno}</b></span>
          <span style={styles.badge}>MicroFEs: <b>{kpis.microfes}</b></span>
          <span style={styles.badge}>Uptime: <b>{kpis.uptime}</b></span>
        </div>

        <div style={styles.kpiGrid}>
          <div style={styles.kpi}>
            <div style={styles.kpiK}>Eventos visibles</div>
            <div style={styles.kpiV}>{kpis.incidents}</div>
            <div style={styles.kpiS}>Filtrados por búsqueda</div>
          </div>

          <div style={styles.kpi}>
            <div style={styles.kpiK}>OK</div>
            <div style={styles.kpiV}>{kpis.ok}</div>
            <div style={styles.kpiS}>Servicios estables</div>
          </div>

          <div style={styles.kpi}>
            <div style={styles.kpiK}>WARN</div>
            <div style={styles.kpiV}>{kpis.warn}</div>
            <div style={styles.kpiS}>Requiere atención</div>
          </div>

          <div style={styles.kpi}>
            <div style={styles.kpiK}>Latencia (mock)</div>
            <div style={styles.kpiV}>
              {entorno === "PRD" ? "120ms" : entorno === "QA" ? "180ms" : "240ms"}
            </div>
            <div style={styles.kpiS}>Promedio del día</div>
          </div>
        </div>

        <div style={styles.controls}>
          <input
            style={styles.input}
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            placeholder="Buscar por id / servicio / estado…"
          />

          <select style={styles.select} value={entorno} onChange={(e) => setEntorno(e.target.value)}>
            <option value="DEV">DEV</option>
            <option value="QA">QA</option>
            <option value="PRD">PRD</option>
          </select>

          <button style={styles.btnGhost} type="button" onClick={() => setFiltro("")}>
            Limpiar búsqueda
          </button>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>🧾 Eventos / Incidentes</h2>
        <p style={styles.sub}>Lista mock para que parezca un dashboard real.</p>

        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Servicio</th>
                <th style={styles.th}>Severidad</th>
                <th style={styles.th}>Estado</th>
                <th style={styles.th}>Cuándo</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((x) => (
                <tr key={x.id}>
                  <td style={styles.td}>{x.id}</td>
                  <td style={styles.td}>{x.servicio}</td>
                  <td style={styles.td}>{x.severidad}</td>
                  <td style={styles.td}>
                    <span style={styles.statusPill(x.estado)}>{x.estado}</span>
                  </td>
                  <td style={styles.td}>{x.when}</td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr>
                  <td style={styles.td} colSpan={5}>
                    No hay resultados para “{filtro}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>📈 Uso por microfrontend (mock)</h2>
        <p style={styles.sub}>Barras simples (sin librerías) para que se vea pro.</p>

        <div style={styles.bars}>
          {Object.entries(uso).map(([k, v]) => (
            <div key={k} style={styles.barRow}>
              <div style={styles.barLabel}>{k}</div>
              <div style={styles.barBg}>
                <div style={styles.barFill(v)} />
              </div>
              <div style={styles.barPct}>{v}%</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
