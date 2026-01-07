import { useState } from "react";
export default function Contact() {
  const [formData, setFormData] = useState({ ime: "", email: "", poruka: "" });
  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("https://mern-tasker-backend.onrender.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResponse(data.poruka || data.error);
  };

  return (
    <div>
      <h2>Kontakt forma</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="ime"
          placeholder="Ime"
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <textarea
          name="poruka"
          placeholder="Poruka"
          onChange={handleChange}
          required
        />
        <button type="submit">Pošalji</button>
      </form>
      {response && <p>{response}</p>}
    </div>
  );
}
