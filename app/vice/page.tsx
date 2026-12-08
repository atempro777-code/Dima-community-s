
"use client";

import { useState } from "react";

export default function VicePage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Анкета на <span className="gold">вице-модератора</span></h1>
        <p>Заполни анкету внимательно и честно.</p>
      </section>

      <section className="section card">
        {sent ? (
          <h2>Анкета заполнена!</h2>
        ) : (
          <form onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}>
            <label>Твой никнейм</label>
            <input className="field" required placeholder="Введите никнейм" />

            <label>Твой Telegram</label>
            <input className="field" required placeholder="@username" />

            <label>Возраст</label>
            <input className="field" type="number" required min="1" />

            <label>Часовой пояс</label>
            <input className="field" required placeholder="Например, МСК" />

            <label>Опыт работы в администрации</label>
            <textarea className="field" required rows={4} />

            <label>Почему мы должны выбрать именно тебя?</label>
            <textarea className="field" required rows={4} />

            <label>Сколько времени готов уделять проекту?</label>
            <textarea className="field" required rows={3} />

            <label>Как поступишь при конфликте между участниками?</label>
            <textarea className="field" required rows={4} />

            <label>Твои идеи для развития сообщества</label>
            <textarea className="field" rows={4} />

            <button className="btn" type="submit">
              Отправить анкету
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
