import './App.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Tasks from "./pages/Tasks";        // NOVO
import Layout from "./components/Layout";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="contact" element={<Contact />} />
          <Route path="tasks" element={<Tasks />} />   {/* NOVO */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;




