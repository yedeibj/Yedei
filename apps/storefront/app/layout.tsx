
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page inaccessible",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout() {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#fff",
          fontFamily: "Arial, sans-serif",
          color: "#202124",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ maxWidth: "520px", width: "100%" }}>
            <div style={{ fontSize: "38px", marginBottom: "28px" }}>
              <span style={{ color: "#5f6368" }}>!</span>
            </div>

            <h1 style={{ fontSize: "24px", fontWeight: 500 }}>
              Ce site est inaccessible
            </h1>

            <p style={{ color: "#5f6368", lineHeight: 1.6 }}>
              Il se peut que la page Web soit temporairement indisponible
              ou qu'elle ait été déplacée définitivement vers une autre adresse.
            </p>

            <p style={{ color: "#777", fontSize: "13px", marginTop: "28px" }}>
              ERR_CONNECTION_FAILED
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
