
const sections = [
  {
    title: "Правила сообщества",
    description: "Основные правила, обязанности участников и порядок общения.",
    href: "/rules",
    number: "01",
  },
  {
    title: "Анкеты персонала",
    description: "Подавай заявку на должность модератора или администратора.",
    href: "/apply",
    number: "02",
  },
  {
    title: "Вице сообщества",
    description: "Стань частью руководства и помогай развивать наше сообщество.",
    href: "/vice",
    number: "03",
  },
  {
    title: "Жалобы",
    description: "Сообщи о нарушении и передай обращение администрации.",
    href: "/complaints",
    number: "04",
  },
  {
    title: "Апелляции",
    description: "Обжалуй наказание или решение администрации.",
    href: "/appeals",
    number: "05",
  },
  {
    title: "Идеи и предложения",
    description: "Предлагай улучшения и делись своими идеями.",
    href: "/ideas",
    number: "06",
  },
  {
    title: "Новости",
    description: "Следи за событиями, изменениями и объявлениями.",
    href: "/news",
    number: "07",
  },
  {
    title: "Личный кабинет",
    description: "Управляй своим профилем и следи за своими заявками.",
    href: "/account",
    number: "08",
  },
];

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container nav">
          <a className="logo" href="/">◆ DIMA COMMUNITY</a>
          <nav className="nav-links">
            <a href="#about">О нас</a>
            <a href="#sections">Разделы</a>
            <a href="/rules">Правила</a>
            <a href="/news">Новости</a>
            <a href="/login">Войти</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="eyebrow">Официальный портал сообщества</div>
            <h1>
              DIMA <span className="gold">COMMUNITY</span>
            </h1>
            <p>
              Единое пространство участников, администрации
              и руководства. Общайся, развивайся и становись
              частью нашей команды.
            </p>
            <div className="actions">
              <a className="btn" href="/apply">
                Подать анкету
              </a>
              <a className="btn btn-outline" href="/rules">
                Читать правила
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="eyebrow">Наше сообщество</div>
            <h2 className="section-title">
              Добро пожаловать в <span className="gold">Dima Community</span>
            </h2>
            <p className="section-description">
              Здесь собраны основные инструменты сообщества:
              подача заявок, обращения, новости и взаимодействие
              с администрацией.
            </p>
            <div className="cards">
              <article className="card">
                <h3>Единая система</h3>
                <p>Все основные разделы сообщества в одном месте.</p>
              </article>
              <article className="card">
                <h3>Команда</h3>
                <p>Возможность присоединиться к персоналу сообщества.</p>
              </article>
              <article className="card">
                <h3>Развитие</h3>
                <p>Предлагай идеи и участвуй в жизни сообщества.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="sections">
          <div className="container">
            <div className="eyebrow">Возможности портала</div>
            <h2 className="section-title">Разделы сайта</h2>
            <p className="section-description">
              Выбери нужный раздел Dima Community.
            </p>
            <div className="cards">
              {sections.map((item) => (
                <a className="card" href={item.href} key={item.number}>
                  <div className="eyebrow">{item.number}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="gold" style={{ marginTop: 18 }}>
                    Открыть раздел →
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="logo">◆ DIMA COMMUNITY</div>
          <p style={{ marginTop: 12 }}>
            © 2026 Dima Community. Все права защищены.
          </p>
          <p style={{ marginTop: 8 }}>
            Официальный портал сообщества.
          </p>
        </div>
      </footer>
    </>
  );
}
