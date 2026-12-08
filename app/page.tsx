
import Link from "next/link";

const sections = [
  { title: "Правила сообщества", desc: "Правила и требования Dima Community", href: "/rules", icon: "📜" },
  { title: "Заявки на должности", desc: "Модераторы и администраторы", href: "/apply", icon: "📝" },
  { title: "Вице-модератор", desc: "Отдельная анкета кандидата", href: "/vice", icon: "👑" },
  { title: "Жалобы", desc: "Сообщить о нарушении", href: "/complaints", icon: "⚠️" },
  { title: "Апелляции", desc: "Обжаловать наказание", href: "/appeals", icon: "⚖️" },
  { title: "Идеи и предложения", desc: "Помочь развитию сообщества", href: "/ideas", icon: "💡" },
  { title: "Новости", desc: "Последние объявления проекта", href: "/news", icon: "📰" },
  { title: "Личный кабинет", desc: "Твой профиль и информация", href: "/account", icon: "👤" },
  { title: "Войти", desc: "Вход по Telegram ID и username", href: "/login", icon: "🔐" },
  { title: "FAQ", desc: "Ответы на частые вопросы", href: "/faq", icon: "❔" },
];

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080808",
      color: "#f5f0e5",
      padding: "35px 18px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: 1050, margin: "auto" }}>
        <header style={{
          textAlign: "center",
          padding: "55px 15px",
          border: "1px solid #806323",
          borderRadius: 22,
          background: "linear-gradient(145deg,#19150b,#090909)"
        }}>
          <div style={{ fontSize: 44 }}>♛</div>
          <p style={{ color: "#c5a451", letterSpacing: 5 }}>WELCOME TO</p>
          <h1 style={{ fontSize: 42, color: "#e5c46b", margin: "12px 0" }}>
            DIMA COMMUNITY
          </h1>
          <p style={{ color: "#aaa", lineHeight: 1.6 }}>
            Единое пространство участников, администрации и команды сообщества.
          </p>
          <Link href="/login" style={{
            display: "inline-block",
            marginTop: 18,
            padding: "13px 28px",
            background: "#c5a451",
            color: "#080808",
            borderRadius: 10,
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Войти в аккаунт
          </Link>
        </header>

        <h2 style={{ color: "#e5c46b", marginTop: 42 }}>
          Разделы сообщества
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
          gap: 16
        }}>
          {sections.map((item) => (
            <Link key={item.href} href={item.href} style={{
              display: "block",
              padding: 22,
              background: "#151515",
              border: "1px solid #51401e",
              borderRadius: 15,
              color: "#f5f0e5",
              textDecoration: "none"
            }}>
              <div style={{ fontSize: 30 }}>{item.icon}</div>
              <h3 style={{ color: "#e5c46b", marginBottom: 8 }}>
                {item.title}
              </h3>
              <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </Link>
          ))}
        </div>

        <footer style={{
          textAlign: "center",
          marginTop: 45,
          padding: 20,
          borderTop: "1px solid #51401e",
          color: "#777"
        }}>
          © 2026 Dima Community. Все права защищены.
        </footer>
      </div>
    </main>
  );
}
