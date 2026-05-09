import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Layout({ children }) {
  return (
    <div>
      <Sidebar />
      <Header />

      <div
        style={{
          marginLeft: "220px", // 👈 sidebar width
          marginTop: "60px",   // 👈 header height
          padding: "20px",
          minHeight: "100vh",
          background: "#f3f4f6"
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Layout;