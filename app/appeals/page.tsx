
"use client";

import { useState } from "react";

export default function AppealsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Центр <span className="gold">апелляций</span></h1>
        <p>Обжалуй наказание, если считаешь его несправедливым.</p>
      </section>

      <section className="section card">
        {sent ? (
          <h2>Апелляция заполнена!</h2>
        ) : (
          <form onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}>
            <label>Твой никнейм</label>
            <input className="field" required placeholder="Введите никнейм" />

            <label>Твой Telegram</label>
            <input className="field" placeholder="@username" />

            <label>Какое наказание получил?</label>
            <select className="field" required defaultValue="">
              <option value="" disabled>Выбери наказание</option>
              <option>Предупреждение</option>
              <option>Мут</option>
              <option>Временный бан</option>
              <option>Постоянный бан</option>
              <option>Другое</option>
            </select>

            <label>Кто выдал наказание?</label>
            <input className="field" required placeholder="Ник администратора" />

            <label>Почему наказание нужно пересмотреть?</label>
            <textarea className="field" required rows={5}
              placeholder="Подробно опиши ситуацию..." />

            <label>Ссылка на доказательства</label>
            <input className="field" placeholder="Ссылка на доказательства" />

            <button className="btn" type="submit">
              Отправить апелляцию
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
