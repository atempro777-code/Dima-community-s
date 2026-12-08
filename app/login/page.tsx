
"use client";

import { useState } from "react";

export default function LoginPage() {
  const [telegramId, setTelegramId] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!/^\d+$/.test(telegramId)) {
      setMessage("Telegram ID должен содержать только цифры.");
      return;
    }

    if (!/^@[a-zA-Z0-9_]{5,32}$/.test(username)) {
      setMessage("Укажи корректный Telegram-ник, например @username.");
      return;
    }

    setMessage("Данные введены! Подключение проверки аккаунта будет следующим этапом.");
  }

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Вход в <span className="gold">аккаунт</span></h1>
        <p>Используй свои данные Telegram.</p>
      </section>

      <section className="section card">
        <form onSubmit={handleSubmit}>
          <label>Telegram ID (ЮЗ)</label>
          <input
            className="field"
            type="text"
            inputMode="numeric"
            required
            value={telegramId}
            onChange={(e) => setTelegramId(e.target.value)}
            placeholder="Например, 123456789"
          />

          <label>Ник Telegram</label>
          <input
            className="field"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@username"
          />

          <button className="btn" type="submit">
            Войти / Зарегистрироваться
          </button>
        </form>

        {message && (
          <p className="gold section">{message}</p>
        )}
      </section>
    </main>
  );
}
