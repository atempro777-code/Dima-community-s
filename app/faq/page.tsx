
"use client";

import { useState } from "react";

const questions = [
  {
    q: "Что такое Dima Community?",
    a: "Это сообщество, в котором участники общаются, предлагают идеи и участвуют в развитии проекта."
  },
  {
    q: "Как подать заявку в администрацию?",
    a: "Открой раздел заявок, выбери должность и заполни анкету."
  },
  {
    q: "Как подать жалобу?",
    a: "Перейди в центр жалоб, укажи ник нарушителя и подробно опиши ситуацию."
  },
  {
    q: "Как обжаловать наказание?",
    a: "Заполни форму апелляции и укажи причину пересмотра наказания."
  },
  {
    q: "Как предложить новую идею?",
    a: "Открой раздел идей и предложений и опиши свою задумку."
  },
  {
    q: "Как связаться с администрацией?",
    a: "Используй доступные контакты проекта или отправь обращение через соответствующий раздел."
  },
  {
    q: "Как узнать статус своей заявки?",
    a: "После подключения личного кабинета к общей базе здесь будет доступно отслеживание статуса."
  },
  {
    q: "Можно ли изменить свои данные?",
    a: "После подключения системы аккаунтов изменение данных будет доступно в личном кабинете."
  }
];

export default function FAQPage() {
  const [opened, setOpened] = useState<number | null>(null);

  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">HELP CENTER</p>
        <h1>Вопросы и <span className="gold">ответы</span></h1>
        <p>Ответы на популярные вопросы участников.</p>
      </section>

      <section className="section">
        {questions.map((item, index) => (
          <article className="card" key={index} style={{ marginBottom: 12 }}>
            <button
              type="button"
              onClick={() => setOpened(opened === index ? null : index)}
              style={{
                width: "100%",
                background: "transparent",
                color: "white",
                border: 0,
                padding: 8,
                textAlign: "left",
                cursor: "pointer",
                fontSize: 16,
                fontWeight: 600
              }}
            >
              {opened === index ? "−" : "+"} {item.q}
            </button>
            {opened === index && (
              <p style={{ padding: 8 }}>{item.a}</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
