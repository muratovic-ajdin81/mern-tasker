import { Outlet, Link } from "react-router-dom";
export default function Layout() {
  return (
    <div>
      <header style={{ backgroundColor: "#282c34", padding: "20px", color: "white" }}>
        <h1>CEPS MERN Tasker</h1>
        <nav>
          <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
          <Link to="/contact" style={{ color: "white", marginRight: "15px" }}>Contact</Link>
          <Link to="/tasks" style={{ color: "white" }}>Tasks</Link>
        </nav>
      </header>
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
      <footer style={{ backgroundColor: "#f5f5f5", textAlign: "center", padding: "10px" }}>
        <p>© 2025 CEPS - Web Tehnologije</p>
      </footer>
    </div>
  );
}
