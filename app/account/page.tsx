
"use client";

import { useState } from "react";

export default function AccountPage() {
  const [name, setName] = useState("");
  const [telegram, setTelegram] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p>
        <h1>Твой <span className="gold">профиль</span></h1>
        <p>Информация об участнике сообщества.</p>
      </section>

      <section className="section card">
        <h2>Данные профиля</h2>

        <form onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}>
          <label>Твой никнейм</label>
          <input
            className="field"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Введите никнейм"
          />

          <label>Telegram</label>
          <input
            className="field"
            value={telegram}
            onChange={(e) => setTelegram(e.target.value)}
            placeholder="@username"
          />

          <button className="btn" type="submit">
            Сохранить профиль
          </button>
        </form>

        {saved && (
          <div className="section">
            <h3 className="gold">Данные введены</h3>
            <p>Никнейм: {name}</p>
            <p>Telegram: {telegram || "Не указан"}</p>
            <p>Роль: Участник</p>
          </div>
        )}
      </section>

      <section className="section card">
        <h2>Мои возможности</h2>
        <div className="cards">
          <a className="btn btn-outline" href="/apply">
            Подать заявку
          </a>
          <a className="btn btn-outline" href="/complaints">
            Подать жалобу
          </a>
          <a className="btn btn-outline" href="/appeals">
            Подать апелляцию
          </a>
          <a className="btn btn-outline" href="/ideas">
            Предложить идею
          </a>
        </div>
      </section>
    </main>
  );
}
