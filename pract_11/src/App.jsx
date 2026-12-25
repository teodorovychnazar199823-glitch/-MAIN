import { useState } from "react";
import AddTimer from "./components/AddTimer";
import Timer from "./components/Timer";
import "./App.css";

function App() {
  const [timers, setTimers] = useState([]);

  function addTimer(title, seconds) {
    setTimers([...timers, { id: Date.now(), title, seconds }]);
  }

  function deleteTimer(id) {
    setTimers(timers.filter((timer) => timer.id !== id));
  }

  return (
    <main className="page">
      <h1 className="page__title">Таймери</h1>
      <AddTimer onAdd={addTimer} />
      <section className="page__list">
        {timers.length === 0 && <p>Таймерів ще немає, додай перший</p>}
        {timers.map((timer) => (
          <Timer
            key={timer.id}
            title={timer.title}
            seconds={timer.seconds}
            onDelete={() => deleteTimer(timer.id)}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
