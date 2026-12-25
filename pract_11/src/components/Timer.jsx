import { useEffect, useState } from "react";
import { formatTime } from "../formatTime";
import "./Timer.css";

function Timer({ title, seconds, onDelete }) {
  const [paused, setPaused] = useState(false);
  const [left, setLeft] = useState(seconds);
  const finished = left === 0;

  useEffect(() => {
    if (paused || finished) return;

    const endTime = Date.now() + left * 1000;

    const interval = setInterval(() => {
      const rest = Math.round((endTime - Date.now()) / 1000);
      setLeft(Math.max(rest, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [paused, finished]);

  const progress = ((seconds - left) / seconds) * 100;

  return (
    <article className="timer">
      <div className="timer__top">
        <p className="timer__time">{formatTime(left)}</p>
        <div className="timer__buttons">
          <button
            className="timer__button"
            type="button"
            disabled={finished}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Продовжити" : "Пауза"}
          </button>
          <button
            className="timer__button timer__button--delete"
            type="button"
            onClick={onDelete}
          >
            Видалити
          </button>
        </div>
      </div>
      <p className="timer__title">
        {title} ({formatTime(seconds)})
      </p>
      <div className="timer__bar">
        <div className="timer__fill" style={{ width: `${progress}%` }}></div>
      </div>
    </article>
  );
}

export default Timer;
