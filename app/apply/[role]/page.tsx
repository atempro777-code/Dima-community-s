
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function ApplicationPage() {
  const params = useParams();
  const role = String(params.role || "");

  const [telegramId, setTelegramId] = useState("");
  const [username, setUsername] = useState("");
  const [answers, setAnswers] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.from("applications").insert({
      telegram_id: telegramId.trim(),
      telegram_username: username.trim().replace(/^@/, ""),
      position: role,
      answers: { text: answers },
    });

    setLoading(false);

    if (error) {
      setMessage("Ошибка отправки: " + error.message);
      return;
    }

    setMessage("Заявка отправлена!");
    setTelegramId("");
    setUsername("");
    setAnswers("");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080808",
      color: "#f5f0e5",
      padding: 25,
      fontFamily: "Arial"
    }}>
      <div style={{ maxWidth: 600, margin: "auto" }}>
        <h1 style={{ color: "#e5c46b" }}>Анкета кандидата</h1>
        <p>Подача заявки в команду Dima Community</p>

        <form onSubmit={submitApplication}>
          <label>Telegram ID</label>
          <input required value={telegramId}
            onChange={e => setTelegramId(e.target.value)}
            style={fieldStyle} />

          <label>Telegram username</label>
          <input required placeholder="@username" value={username}
            onChange={e => setUsername(e.target.value)}
            style={fieldStyle} />

          <label>Почему мы должны выбрать тебя?</label>
          <textarea required value={answers}
            onChange={e => setAnswers(e.target.value)}
            style={{ ...fieldStyle, minHeight: 140 }} />

          <button disabled={loading} style={buttonStyle}>
            {loading ? "Отправка..." : "Отправить заявку"}
          </button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </main>
  );
}

const fieldStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box" as const,
  padding: 13,
  margin: "8px 0 20px",
  borderRadius: 8,
  border: "1px solid #806323",
  background: "#151515",
  color: "white",
  fontSize: 16
};

const buttonStyle = {
  padding: 14,
  width: "100%",
  border: 0,
  borderRadius: 8,
  background: "#c5a451",
  color: "#080808",
  fontWeight: "bold" as const,
  fontSize: 16
};
