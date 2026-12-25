import { useState } from "react";
import "./AddTimer.css";

function AddTimer({ onAdd }) {
  const [title, setTitle] = useState("");
  const [seconds, setSeconds] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === "") return;

    onAdd(title.trim(), Number(seconds));
    setTitle("");
    setSeconds("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__field">
        Назва
        <input
          className="form__input"
          type="text"
          placeholder="Паста"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>
      <label className="form__field">
        Секунди
        <input
          className="form__input"
          type="number"
          min="1"
          max="359999"
          placeholder="120"
          required
          value={seconds}
          onChange={(event) => setSeconds(event.target.value)}
        />
      </label>
      <button className="form__button" type="submit">Додати</button>
    </form>
  );
}

export default AddTimer;
