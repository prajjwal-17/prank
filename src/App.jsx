import { useState, useEffect, useRef } from "react";
import oont from "./oont.jpeg";

const COLORS = {
  bg: "#0f1117",
  surface: "#1a1d27",
  border: "#2a2d3a",
  accent: "#4f8ef7",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  text: "#e8eaf0",
  muted: "#8b8fa8",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Sora:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.bg}; color: ${COLORS.text}; font-family: 'Sora', sans-serif; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  input::placeholder { color: #3a3d52; }
  input:focus { outline: none; }
`;

// ─── Top Bar ──────────────────────────────────────────────────────────────────
function TopBar({ candidateName, testName, timeLeft, totalTime }) {
  const pct = totalTime ? ((totalTime - timeLeft) / totalTime) * 100 : 0;
  const mins = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const secs = (timeLeft % 60).toString().padStart(2, "0");
  const isLow = timeLeft < 300;
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(15,17,23,0.95)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${COLORS.border}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 24, height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.accent}, #7c3aed)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>RT</div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>RT Solutions</span>
        </div>
        <div style={{ width: 1, height: 28, background: COLORS.border }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{testName}</div>
          <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 1 }}>Candidate: {candidateName}</div>
        </div>
        {timeLeft !== null && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 8, background: isLow ? "rgba(239,68,68,0.1)" : "rgba(79,142,247,0.08)", border: `1px solid ${isLow ? "rgba(239,68,68,0.3)" : "rgba(79,142,247,0.2)"}`, flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isLow ? COLORS.danger : COLORS.accent} strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 15, fontWeight: 500, color: isLow ? COLORS.danger : COLORS.text, animation: isLow ? "pulse 1s infinite" : "none" }}>{mins}:{secs}</span>
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: COLORS.success, flexShrink: 0 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.success, animation: "pulse 2s infinite" }} />
          Proctored
        </div>
      </div>
      <div style={{ height: 2, background: COLORS.border }}>
        <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${COLORS.accent}, #7c3aed)`, transition: "width 1s linear" }} />
      </div>
    </div>
  );
}

// ─── Login ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!email.trim() || !password.trim()) { setError("Please enter your email and password."); return; }
    setError(""); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      onLogin(name);
    }, 1200);
  }

  const inputStyle = {
    width: "100%", padding: "12px 14px", borderRadius: 10,
    background: "#13151f", border: `1px solid ${COLORS.border}`,
    color: COLORS.text, fontSize: 14, fontFamily: "inherit",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.bg, padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 420, animation: "fadeIn 0.5s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, margin: "0 auto 14px", background: `linear-gradient(135deg, ${COLORS.accent}, #7c3aed)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800 }}>RT</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>RT Solutions</h1>
          <p style={{ fontSize: 13, color: COLORS.muted }}>Candidate Assessment Portal</p>
        </div>

        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 28 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>Sign in to continue</h2>
          <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 24 }}>Use the credentials shared by your recruiter.</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: COLORS.muted, display: "block", marginBottom: 6, fontWeight: 500 }}>Email Address</label>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: COLORS.muted, display: "block", marginBottom: 6, fontWeight: 500 }}>Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
            </div>

            {error && (
              <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", fontSize: 13, color: COLORS.danger }}>{error}</div>
            )}

            <button onClick={handleSubmit} disabled={loading} style={{
              padding: "13px", borderRadius: 10, border: "none",
              background: loading ? COLORS.border : `linear-gradient(135deg, ${COLORS.accent}, #6366f1)`,
              color: "#fff", fontSize: 14, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4,
            }}>
              {loading ? (<><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />Verifying…</>) : "Sign In →"}
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: COLORS.muted, marginTop: 20 }}>
          Having trouble? Contact <span style={{ color: COLORS.accent }}>hr@rtsolutions.in</span>
        </p>
      </div>
    </div>
  );
}

// ─── System Checks ────────────────────────────────────────────────────────────
function SystemChecks({ onComplete }) {
  const [checks, setChecks] = useState({ fullscreen: "idle", camera: "idle", mic: "idle", internet: "idle" });
  const [errors, setErrors] = useState({});
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const checkMeta = {
    fullscreen: { label: "Fullscreen Mode", icon: "🖥️", desc: "Browser must be in fullscreen for proctoring" },
    camera: { label: "Camera Access", icon: "📷", desc: "Required for identity verification" },
    mic: { label: "Microphone", icon: "🎙️", desc: "Audio monitoring during test" },
    internet: { label: "Connection Stability", icon: "🌐", desc: "Checking network stability" },
  };

  function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

  async function runChecks() {
    setRunning(true); setDone(false); setErrors({});
    setChecks({ fullscreen: "idle", camera: "idle", mic: "idle", internet: "idle" });

    setChecks(c => ({ ...c, fullscreen: "running" }));
    await delay(400);
    try {
      await document.documentElement.requestFullscreen();
      setChecks(c => ({ ...c, fullscreen: "passed" }));
    } catch {
      setChecks(c => ({ ...c, fullscreen: "failed" }));
      setErrors(e => ({ ...e, fullscreen: "Could not enter fullscreen. Please allow it." }));
    }
    await delay(600);

    setChecks(c => ({ ...c, camera: "running", mic: "running" }));
    await delay(400);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
      await delay(700);
      setChecks(c => ({ ...c, camera: "passed" }));
      await delay(400);
      setChecks(c => ({ ...c, mic: "passed" }));
    } catch (err) {
      const msg = err.name === "NotAllowedError" ? "Permission denied. Please allow access in browser settings." : "Device not found or unavailable.";
      setChecks(c => ({ ...c, camera: "failed", mic: "failed" }));
      setErrors(e => ({ ...e, camera: msg, mic: msg }));
    }
    await delay(600);

    setChecks(c => ({ ...c, internet: "running" }));
    await delay(500);
    try {
      const t = Date.now();
      await fetch(`https://www.google.com/favicon.ico?_=${t}`, { mode: "no-cors", cache: "no-cache" });
      setChecks(c => ({ ...c, internet: "passed" }));
    } catch {
      if (navigator.onLine) {
        setChecks(c => ({ ...c, internet: "passed" }));
      } else {
        setChecks(c => ({ ...c, internet: "failed" }));
        setErrors(e => ({ ...e, internet: "No internet connection detected." }));
      }
    }
    await delay(400);
    setDone(true);
  }

  const allPassed = Object.values(checks).every(v => v === "passed");
  const anyFailed = Object.values(checks).some(v => v === "failed");

  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>System Readiness Check</h2>
        <p style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.6 }}>We need to verify your system before the assessment. Camera, microphone, and fullscreen are required.</p>
      </div>

      <div style={{
        marginBottom: 18, borderRadius: 12, overflow: "hidden",
        border: `1px solid ${checks.camera === "passed" ? "rgba(34,197,94,0.3)" : COLORS.border}`,
        background: "#050507", height: 170, position: "relative",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <video ref={videoRef} muted playsInline style={{ width: "100%", height: "100%", objectFit: "cover", display: checks.camera === "passed" ? "block" : "none" }} />
        {checks.camera !== "passed" && (
          <div style={{ textAlign: "center", color: COLORS.muted }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
            <div style={{ fontSize: 12 }}>Camera preview will appear here</div>
          </div>
        )}
        {checks.camera === "passed" && (
          <div style={{ position: "absolute", top: 10, left: 10, display: "flex", alignItems: "center", gap: 6, background: "rgba(0,0,0,0.65)", padding: "4px 10px", borderRadius: 20, fontSize: 11, color: COLORS.success }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.success, animation: "pulse 1.5s infinite" }} />
            Live
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {Object.entries(checkMeta).map(([key, meta]) => {
          const status = checks[key];
          return (
            <div key={key} style={{
              display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", borderRadius: 12,
              background: status === "passed" ? "rgba(34,197,94,0.05)" : status === "failed" ? "rgba(239,68,68,0.05)" : COLORS.surface,
              border: `1px solid ${status === "passed" ? "rgba(34,197,94,0.2)" : status === "failed" ? "rgba(239,68,68,0.25)" : status === "running" ? "rgba(79,142,247,0.3)" : COLORS.border}`,
              transition: "all 0.3s ease",
            }}>
              <div style={{ fontSize: 20 }}>{meta.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{meta.label}</div>
                <div style={{ fontSize: 12, color: status === "failed" ? COLORS.danger : COLORS.muted, marginTop: 2 }}>
                  {status === "failed" && errors[key] ? errors[key] : meta.desc}
                </div>
              </div>
              <div style={{ flexShrink: 0 }}>
                {status === "idle" && <span style={{ fontSize: 12, color: COLORS.muted }}>Pending</span>}
                {status === "running" && <div style={{ width: 20, height: 20, border: `2px solid ${COLORS.accent}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />}
                {status === "passed" && <div style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.success, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✓</div>}
                {status === "failed" && <div style={{ width: 24, height: 24, borderRadius: "50%", background: COLORS.danger, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✗</div>}
              </div>
            </div>
          );
        })}
      </div>

      {!running ? (
        <button onClick={runChecks} style={{ width: "100%", padding: "14px", borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.accent}, #6366f1)`, border: "none", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
          Run System Checks
        </button>
      ) : done && anyFailed ? (
        <button onClick={runChecks} style={{ width: "100%", padding: "14px", borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.warning}, #d97706)`, border: "none", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", animation: "fadeIn 0.4s ease" }}>
          Retry Failed Checks
        </button>
      ) : done && allPassed ? (
        <button onClick={onComplete} style={{ width: "100%", padding: "14px", borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.success}, #16a34a)`, border: "none", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", animation: "fadeIn 0.4s ease" }}>
          All Systems Ready — Continue →
        </button>
      ) : (
        <div style={{ padding: "14px", borderRadius: 10, background: COLORS.surface, border: `1px solid ${COLORS.border}`, textAlign: "center", fontSize: 14, color: COLORS.muted }}>
          <span style={{ animation: "pulse 1.2s infinite", display: "inline-block" }}>Running diagnostics…</span>
        </div>
      )}
    </div>
  );
}

// ─── Rules Page ───────────────────────────────────────────────────────────────
function Rules({ onAccept }) {
  const [accepted, setAccepted] = useState(false);
  const rules = [
    "You may not navigate away from this window during the test. Tab switching is monitored.",
    "All responses are recorded. Do not use external resources, notes, or assistance.",
    "Your camera and microphone will remain active throughout the assessment.",
    "You have exactly 45 minutes to complete all sections.",
    "Submitting will lock your answers — review carefully before submitting.",
    "Any suspicious activity may result in disqualification.",
  ];
  return (
    <div style={{ animation: "fadeIn 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px", borderRadius: 20, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", fontSize: 12, color: COLORS.warning, marginBottom: 14 }}>⚠️ Read Carefully Before Proceeding</div>
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>Test Rules & Guidelines</h2>
        <p style={{ fontSize: 14, color: COLORS.muted }}>Software Engineering Assessment · 3 Sections · 45 Minutes</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {rules.map((rule, i) => (
          <div key={i} style={{ display: "flex", gap: 14, padding: "14px 16px", background: COLORS.surface, borderRadius: 10, border: `1px solid ${COLORS.border}`, animation: `fadeIn 0.4s ease ${i * 0.05}s both` }}>
            <div style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0, background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: COLORS.accent }}>{i + 1}</div>
            <p style={{ fontSize: 13, color: "#c8cadb", lineHeight: 1.6 }}>{rule}</p>
          </div>
        ))}
      </div>
      <label style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "16px", borderRadius: 10, background: accepted ? "rgba(79,142,247,0.06)" : COLORS.surface, border: `1px solid ${accepted ? "rgba(79,142,247,0.3)" : COLORS.border}`, cursor: "pointer", marginBottom: 20, transition: "all 0.2s" }}>
        <input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} style={{ marginTop: 2, accentColor: COLORS.accent, width: 16, height: 16 }} />
        <span style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.6 }}>I have read and understand all rules. I agree to complete this assessment honestly without unauthorized assistance.</span>
      </label>
      <button disabled={!accepted} onClick={onAccept} style={{ width: "100%", padding: "14px", borderRadius: 10, background: accepted ? `linear-gradient(135deg, ${COLORS.accent}, #6366f1)` : COLORS.surface, border: `1px solid ${accepted ? "transparent" : COLORS.border}`, color: accepted ? "#fff" : COLORS.muted, fontSize: 15, fontWeight: 600, cursor: accepted ? "pointer" : "not-allowed", transition: "all 0.3s ease" }}>
        Begin Assessment
      </button>
    </div>
  );
}

// ─── Welcome / Start Screen ───────────────────────────────────────────────────
function WelcomeStart({ candidateName, onStart }) {
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(candidateName)}&background=4f8ef7&color=fff&size=200&bold=true&font-size=0.38&rounded=true`;
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center", animation: "fadeIn 0.5s ease" }}>
      <div style={{ width: 110, height: 110, borderRadius: "50%", margin: "0 auto 20px", border: `3px solid ${COLORS.accent}`, overflow: "hidden", boxShadow: `0 0 0 6px rgba(79,142,247,0.1)` }}>
        <img src={avatarUrl} alt={candidateName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, marginBottom: 14, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", fontSize: 12, color: COLORS.success }}>
        ✓ Identity Verified
      </div>

      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Welcome, {candidateName}!</h2>
      <p style={{ fontSize: 14, color: COLORS.muted, lineHeight: 1.75, marginBottom: 28 }}>
        You're about to begin the <strong style={{ color: COLORS.text }}>Software Engineering Assessment</strong> for RT Solutions.
        The test contains <strong style={{ color: COLORS.text }}>5 questions</strong> across 3 sections and must be completed within <strong style={{ color: COLORS.text }}>45 minutes</strong>.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
        {[{ icon: "📋", label: "5 Questions", sub: "MCQ format" }, { icon: "⏱️", label: "45 Minutes", sub: "Timed test" }, { icon: "🎥", label: "Proctored", sub: "Camera on" }].map(({ icon, label, sub }) => (
          <div key={label} style={{ padding: "16px 12px", borderRadius: 12, background: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "14px 16px", borderRadius: 10, marginBottom: 24, background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.2)", fontSize: 13, color: "#d4a847", lineHeight: 1.6, textAlign: "left" }}>
        ⚠️ Once you click <strong>Start Test</strong>, the timer will begin immediately. Make sure you're in a quiet environment.
      </div>

      <button onClick={onStart} style={{ width: "100%", padding: "15px", borderRadius: 12, border: "none", background: `linear-gradient(135deg, ${COLORS.accent}, #6366f1)`, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 24px rgba(79,142,247,0.3)` }}>
        Start Test →
      </button>
    </div>
  );
}

// ─── Test Screen (Placeholder) ────────────────────────────────────────────────
function TestScreen({ onSubmit }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "60vh",
      animation: "fadeIn 0.5s ease",
      textAlign: "center",
      gap: 32,
    }}>
      {/* Image Placeholder */}
  <div
  style={{
    width: "100%",
    maxWidth: 900,
    height: 320,        // small window
    margin: "20px auto",
    borderRadius: 16,
    overflow: "hidden",
    border: `1px solid ${COLORS.border}`,
    background: COLORS.surface,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  <img
    src={oont}
    alt="test"
    style={{
      maxWidth: "100%",
      maxHeight: "100%",
      objectFit: "contain"
    }}
  />
</div>
      {/* Message Placeholder */}
      <div style={{
        maxWidth: 560,
        padding: "28px 32px",
        borderRadius: 14,
        background: COLORS.surface,
        border: `1px solid ${COLORS.border}`,
      }}>
        <p style={{
          fontSize: 15,
          color: COLORS.muted,
          lineHeight: 1.8,
          fontStyle: "italic",
        }}>
          Bsdk aagya swaad madarchod rajasthani
        </p>
      </div>
    </div>
  );
}

// ─── Results ──────────────────────────────────────────────────────────────────
function Results({ answers }) {
  const QUESTIONS = [];
  const score = 0;
  const pct = 0;
  const passed = false;
  return (
    <div style={{ maxWidth: 580, margin: "0 auto", animation: "fadeIn 0.5s ease", textAlign: "center" }}>
      <div style={{ width: 100, height: 100, borderRadius: "50%", margin: "0 auto 24px", background: "rgba(239,68,68,0.1)", border: `3px solid ${COLORS.danger}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42 }}>📋</div>
      <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Assessment Submitted</h2>
      <p style={{ fontSize: 15, color: COLORS.muted, marginBottom: 32 }}>Your responses have been recorded and sent for review.</p>
      <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 24 }}>A detailed report will be sent to your registered email within 24 hours.</p>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [stage, setStage] = useState("login");
  const [candidateName, setCandidateName] = useState("");
  const [answers, setAnswers] = useState(null);
  const [timeLeft, setTimeLeft] = useState(45 * 60);

  useEffect(() => {
    if (stage !== "test") return;
    const t = setInterval(() => setTimeLeft(s => {
      if (s <= 1) { clearInterval(t); setStage("results"); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [stage]);

  if (stage === "login") {
    return (<><style>{globalStyles}</style><Login onLogin={name => { setCandidateName(name); setStage("checks"); }} /></>);
  }

  const STEPS = ["checks", "rules", "welcome"];
  const stepLabels = ["System Check", "Rules", "Ready"];

  return (
    <>
      <style>{globalStyles}</style>
      <TopBar candidateName={candidateName} testName="Software Engineering · Screening Round" timeLeft={stage === "test" ? timeLeft : null} totalTime={45 * 60} />

      <div style={{ paddingTop: 80, paddingBottom: 60, minHeight: "100vh" }}>
        <div style={{ maxWidth: stage === "test" ? 1100 : 640, margin: "0 auto", padding: "40px 24px" }}>

          {STEPS.includes(stage) && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 36 }}>
              {stepLabels.map((label, i) => {
                const stepIndex = STEPS.indexOf(stage);
                const done = i < stepIndex, active = i === stepIndex;
                return (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", background: done ? COLORS.success : active ? COLORS.accent : "transparent", border: `2px solid ${done ? COLORS.success : active ? COLORS.accent : COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: done || active ? "#fff" : COLORS.muted }}>{done ? "✓" : i + 1}</div>
                      <span style={{ fontSize: 13, color: active ? COLORS.text : COLORS.muted, fontWeight: active ? 500 : 400 }}>{label}</span>
                    </div>
                    {i < 2 && <div style={{ width: 32, height: 1, background: COLORS.border }} />}
                  </div>
                );
              })}
            </div>
          )}

          {stage === "checks" && <SystemChecks onComplete={() => setStage("rules")} />}
          {stage === "rules" && <Rules onAccept={() => setStage("welcome")} />}
          {stage === "welcome" && <WelcomeStart candidateName={candidateName} onStart={() => setStage("test")} />}
          {stage === "test" && <TestScreen onSubmit={ans => { setAnswers(ans); setStage("results"); }} />}
          {stage === "results" && <Results answers={answers || {}} />}
        </div>
      </div>
    </>
  );
}