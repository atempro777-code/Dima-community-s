
"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [siteName, setSiteName] = useState("Dima Community");
  const [description, setDescription] = useState(
    "Официальное сообщество Dima Community"
  );
  const [theme, setTheme] = useState("Premium Black & Gold");
  const [saved, setSaved] = useState(false);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">PROJECT CONTROL</p>
        <h1>Настройки <span className="gold">сайта</span></h1>
        <p>Основная информация о проекте.</p>
      </section>

      <section className="section card">
        <h2>Информация о сообществе</h2>

        <form onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}>
          <label>Название сайта</label>
          <input
            className="field"
            value={siteName}
            onChange={(e) => {
              setSiteName(e.target.value);
              setSaved(false);
            }}
            required
          />

          <label>Описание</label>
          <textarea
            className="field"
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setSaved(false);
            }}
          />

          <label>Дизайн</label>
          <select
            className="field"
            value={theme}
            onChange={(e) => {
              setTheme(e.target.value);
              setSaved(false);
            }}
          >
            <option>Premium Black & Gold</option>
            <option>Dark Minimal</option>
            <option>Classic</option>
          </select>

          <button className="btn" type="submit">
            Сохранить настройки
          </button>
        </form>

        {saved && (
          <p className="gold section">
            Настройки изменены на этой странице.
          </p>
        )}
      </section>

      <section className="section card">
        <h2>Информация о проекте</h2>
        <p>Название: Dima Community</p>
        <p>Тип проекта: Multi-user</p>
        <p>Оформление: Premium</p>
        <p>Версия: 1.0</p>
      </section>
    </main>
  );
}
