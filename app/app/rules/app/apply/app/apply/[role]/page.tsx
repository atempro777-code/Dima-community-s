
"use client";

import { useState } from "react";

export default function ApplicationPage({
  params,
}: {
  params: { role: string };
}) {
  const names: Record<string, string> = {
    "junior-moderator": "Младший модератор",
    "senior-moderator": "Старший модератор",
    "junior-admin": "Младший администратор",
    "senior-admin": "Старший администратор",
  };

  const [message, setMessage] = useState("");

  const title = names[params.role];

  if (!title) {
    return <main className="container section">Должность не найдена.</main>;
  }

  return (
    <main className="container section">
      <a href="/apply" className="gold">← Назад к должностям</a>

      <div className="eyebrow" style={{ marginTop: 35 }}>
        Dima Community
      </div>

      <h1 className="section-title">
        Анкета: <span className="gold">{title}</span>
      </h1>

      <p className="section-description">
        Заполни все необходимые поля.
      </p>

      <form
        className="card"
        style={{ display: "grid", gap: 16 }}
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("Форма создана. Подключение отправки в общую базу будет следующим этапом.");
        }}
      >
        {[
          ["Имя или ник", "text"],
          ["Telegram", "text"],
          ["Возраст", "number"],
          ["Опыт работы", "text"],
          ["Активность в день (часы)", "number"],
        ].map(([label, type]) => (
          <label key={label} style={{ display: "grid", gap: 8 }}>
            <span className="gold">{label}</span>
            <input
              required
              type={type}
              placeholder={label}
              style={{
                padding: 14,
                borderRadius: 9,
                background: "#090909",
                border: "1px solid #66502b",
                color: "white",
              }}
            />
          </label>
        ))}

        <label style={{ display: "grid", gap: 8 }}>
          <span className="gold">Почему хочешь получить должность?</span>
          <select required style={{ padding: 14, background: "#141414", color: "white" }}>
            <option value="">Выбери причину</option>
            <option>Хочу помогать сообществу</option>
            <option>Хочу поддерживать порядок</option>
            <option>Хочу помогать администрации</option>
            <option>Хочу развивать сообщество</option>
          </select>
        </label>

        {[
          "Почему мы должны выбрать именно тебя?",
          "Какие у тебя есть идеи для сообщества?",
          "Как поступишь при конфликте участников?",
          "Дополнительная информация",
        ].map((label) => (
          <label key={label} style={{ display: "grid", gap: 8 }}>
            <span className="gold">{label}</span>
            <textarea
              required
              rows={4}
              placeholder="Напиши свой ответ..."
              style={{
                padding: 14,
                borderRadius: 9,
                background: "#090909",
                border: "1px solid #66502b",
                color: "white",
              }}
            />
          </label>
        ))}

        <button className="btn" type="submit">
          Проверить заполнение
        </button>

        {message && <p className="gold">{message}</p>}
      </form>

      <p style={{ color: "#999", marginTop: 18 }}>
        Пока это демонстрационная форма. Сохранение заявок
        в общую базу подключим отдельно.
      </p>
    </main>
  );
}
