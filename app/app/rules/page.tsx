
export default function RulesPage() {
  const rules = [
    "Уважайте всех участников сообщества.",
    "Запрещены оскорбления, травля и провокации.",
    "Запрещён спам и массовая реклама без разрешения.",
    "Запрещено выдавать себя за администрацию.",
    "Решения администрации необходимо выполнять.",
    "Запрещено публиковать личные данные других людей.",
    "Спорные ситуации решаются через обращения администрации.",
    "За нарушения могут выдаваться предупреждения, муты и баны.",
  ];

  return (
    <main className="container section">
      <a className="gold" href="/">← На главную</a>
      <div className="eyebrow" style={{ marginTop: 35 }}>
        Dima Community
      </div>
      <h1 className="section-title" style={{ marginTop: 15 }}>
        Правила <span className="gold">сообщества</span>
      </h1>
      <p className="section-description">
        Правила обязательны для всех участников и сотрудников.
      </p>

      <div className="cards">
        {rules.map((rule, index) => (
          <article className="card" key={index}>
            <h3>Правило {index + 1}</h3>
            <p>{rule}</p>
          </article>
        ))}
      </div>

      <p style={{ color: "#999", marginTop: 30 }}>
        Администрация может обновлять правила и публиковать изменения
        в разделе новостей.
      </p>
    </main>
  );
}
