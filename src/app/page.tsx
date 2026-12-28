// ClipChase was shut down in December 2026. The full landing page is in git history.
import { makeTheme } from "./lib";
import { Logo } from "./shared";

export default function Shutdown() {
  const T = makeTheme(false);
  return (
    <main
      style={{
        minHeight: "100vh",
        background: T.bg,
        color: T.text,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 460 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <Logo size={28} />
          <span style={{ fontWeight: 700, fontSize: 18 }}>ClipChase</span>
        </div>
        <h1 style={{ fontSize: 30, lineHeight: 1.2, fontWeight: 700, margin: "0 0 14px" }}>
          ClipChase has shut down.
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: T.sub, margin: "0 0 12px" }}>
          Search stopped working on 7 December 2026. You can remove the extension from Chrome:
          right-click its icon and choose “Remove from Chrome”.
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: T.sub, margin: 0 }}>
          Thank you to everyone who used it.
        </p>
      </div>
    </main>
  );
}
