import React from "react";
// Navbar branding only

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-30 backdrop-blur"
      style={{
        background: "linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="leading-tight select-none">
          <div style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>NMIMS</div>
          <div style={{ color: "#e5e7eb", letterSpacing: 2, fontSize: 10 }}>UNIVERSITY</div>
        </div>
        <div />
      </div>
    </header>
  );
}


