import "./global.css";
import Image from "next/image";

export const metadata = {
  title: "ISSA Portal",
  description: "University of La Verne International Services and Study Abroad Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f5f1e8",
        }}
      >
        <div
          style={{
            backgroundColor: "#1f2a1f",
            color: "white",
            padding: "12px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Image
              src="/logo.png"
              alt="University of La Verne logo"
              width={48}
              height={48}
              style={{ objectFit: "contain" }}
            />
            <div>
              <div style={{ fontSize: "14px", opacity: 0.9 }}>
                University of La Verne
              </div>
              <div style={{ fontSize: "18px", fontWeight: "bold" }}>
                ISSA Portal
              </div>
            </div>
          </div>

          <div>
            <a
              href="/dashboard"
              style={{
                color: "white",
                marginRight: "20px",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Dashboard
            </a>
            <a
              href="/login"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Logout
            </a>
          </div>
        </div>

        {children}
      </body>
    </html>
  );
}