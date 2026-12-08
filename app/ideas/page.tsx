
"use client";

import { useState } from "react";

export default function IdeasPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Идеи и <span className="gold">предложения</span></h1>
        <p>Помоги сделать наше сообщество лучше!</p>
      </section>

      <section className="section card">
        {sent ? (
          <h2>Предложение заполнено!</h2>
        ) : (
          <form onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}>
            <label>Твой никнейм</label>
            <input className="field" required placeholder="Введите никнейм" />

            <label>Тип предложения</label>
            <select className="field" required defaultValue="">
              <option value="" disabled>Выбери категорию</option>
              <option>Новая функция</option>
              <option>Улучшение сообщества</option>
              <option>Мероприятие</option>
              <option>Изменение правил</option>
              <option>Другое</option>
            </select>

            <label>Название идеи</label>
            <input className="field" required placeholder="Краткое название" />

            <label>Подробное описание</label>
            <textarea className="field" required rows={5}
              placeholder="Расскажи о своей идее..." />

            <label>Какую пользу принесёт идея?</label>
            <textarea className="field" rows={4}
              placeholder="Опиши ожидаемый результат..." />

            <button className="btn" type="submit">
              Отправить предложение
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
