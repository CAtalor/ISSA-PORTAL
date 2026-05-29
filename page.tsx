export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f1e8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "14px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
          textAlign: "center",
          maxWidth: "700px",
        }}
      >
        <h1 style={{ color: "#2f4a3a", marginBottom: "16px" }}>
          Welcome to the ISSA Student Portal
        </h1>
        <p style={{ fontSize: "18px", lineHeight: 1.7, color: "#333" }}>
          This platform is designed to help international students at the
          University of La Verne access announcements, resources, events, and
          important updates in one centralised space.
        </p>
        <a
          href="/login"
          style={{
            display: "inline-block",
            marginTop: "24px",
            padding: "12px 24px",
            backgroundColor: "#2f4a3a",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Go to Login
        </a>
      </div>
    </main>
  );
}