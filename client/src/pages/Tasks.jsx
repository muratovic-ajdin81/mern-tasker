import { useState, useEffect } from "react";
export default function Tasks() {
  const [tasks, setTasks] = useState([]); // lista taskova sa servera

  useEffect(() => { // useEffect se izvršava kad se komponenta prikaže
  async function fetchTasks() { // Definišemo asinhronu funkciju za dohvat podataka sa servera
      const res = await fetch("https://mern-tasker-backend.onrender.com/api/tasks");
      const data = await res.json(); // Pretvaramo JSON u JS niz/objekat
      setTasks(data);                //Upisujemo podatke u state (u varijablu tasks)

  }
  fetchTasks(); // Pozivamo funkciju da se podaci stvarno i učitaju
}, []); // Prazan niz znači da se efekt izvrši samo jednom (pri prvom prikazu)
return (
  <div>
    <h2>Lista taskova</h2>

    {tasks.length === 0 && (
      <p>Trenutno nema nijednog taska.</p>
    )}

    {tasks.length > 0 && (
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Naslov</th>
            <th>Završen?</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task._id}>
              <td>{task._id}</td>
              <td>{task.title}</td>
              <td>{task.completed ? "Da" : "Ne"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

}

