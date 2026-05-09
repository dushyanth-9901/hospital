function Header() {
  return (
    <div style={{
      position: "fixed",
      left: "220px",
      top: "0",
      width: "calc(100% - 220px)",
      height: "60px",
      background: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3>ABD Hospital</h3>
      <div>👤 Admin</div>
    </div>
  );
}

export default Header;