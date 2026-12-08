
"use client";

import { useState } from "react";

const sections = [
  { title: "Заявки", description: "Проверка анкет модераторов и администраторов", icon: "📋" },
  { title: "Жалобы", description: "Рассмотрение жалоб участников", icon: "⚠️" },
  { title: "Апелляции", description: "Пересмотр выданных наказаний", icon: "⚖️" },
  { title: "Предложения", description: "Идеи и предложения сообщества", icon: "💡" },
  { title: "Участники", description: "Управление аккаунтами и ролями", icon: "👥" },
  { title: "Новости", description: "Публикация объявлений проекта", icon: "📰" },
];

export default function AdminPage() {
  const [active, setActive] = useState("Заявки");

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">CONTROL CENTER</p>
        <h1>Панель <span className="gold">управления</span></h1>
        <p>Центр управления сообществом Dima Community.</p>
      </section>

      <section className="section">
        <div className="cards">
          {sections.map((item) => (
            <button
              key={item.title}
              className="card"
              onClick={() => setActive(item.title)}
              style={{
                textAlign: "left",
                cursor: "pointer",
                color: "white",
                border: active === item.title
                  ? "1px solid #d6aa54"
                  : "1px solid #332a1c",
                background: "#111"
              }}
            >
              <h2>{item.icon} {item.title}</h2>
              <p>{item.description}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="section card">
        <p className="eyebrow">ВЫБРАННЫЙ РАЗДЕЛ</p>
        <h2 className="gold">{active}</h2>
        <p>
          Здесь будут отображаться данные раздела «{active}».
        </p>
        <p>
          После подключения общей базы данных здесь появятся
          заявки, статусы, инструменты проверки и управления.
        </p>
      </section>

      <footer className="footer">
        Dima Community · Administration
      </footer>
    </main>
  );
}
