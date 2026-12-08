
"use client";

import { useState } from "react";

export default function ComplaintsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Центр <span className="gold">жалоб</span></h1>
        <p>Сообщи о нарушении правил сообщества.</p>
      </section>

      <section className="section card">
        {sent ? (
          <h2>Жалоба заполнена!</h2>
        ) : (
          <form onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}>
            <label>Твой никнейм</label>
            <input className="field" required placeholder="Введите никнейм" />

            <label>На кого жалоба?</label>
            <input className="field" required placeholder="Ник нарушителя" />

            <label>Причина жалобы</label>
            <select className="field" required defaultValue="">
              <option value="" disabled>Выбери причину</option>
              <option>Оскорбления</option>
              <option>Спам</option>
              <option>Провокации</option>
              <option>Нарушение правил</option>
              <option>Другое</option>
            </select>

            <label>Подробное описание</label>
            <textarea className="field" required rows={5}
              placeholder="Опиши ситуацию..." />

            <label>Ссылка на доказательства</label>
            <input className="field" placeholder="Ссылка на сообщение или скриншот" />

            <button className="btn" type="submit">
              Отправить жалобу
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
