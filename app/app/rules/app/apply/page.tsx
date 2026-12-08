
const positions = [
  {
    title: "Младший модератор",
    description: "Помощь участникам и контроль порядка в сообществе.",
    href: "/apply/junior-moderator",
  },
  {
    title: "Старший модератор",
    description: "Контроль работы модераторов и решение сложных ситуаций.",
    href: "/apply/senior-moderator",
  },
  {
    title: "Младший администратор",
    description: "Помощь администрации и рассмотрение обращений.",
    href: "/apply/junior-admin",
  },
  {
    title: "Старший администратор",
    description: "Управление персоналом и контроль работы администрации.",
    href: "/apply/senior-admin",
  },
];

export default function ApplyPage() {
  return (
    <main className="container section">
      <a href="/" className="gold">← На главную</a>

      <div className="eyebrow" style={{ marginTop: 35 }}>
        Набор персонала
      </div>

      <h1 className="section-title">
        Анкеты <span className="gold">персонала</span>
      </h1>

      <p className="section-description">
        Выбери должность, внимательно заполни анкету
        и отправь её на рассмотрение руководству.
      </p>

      <div className="cards">
        {positions.map((position, index) => (
          <a
            href={position.href}
            className="card"
            key={position.href}
          >
            <div className="eyebrow">
              ДОЛЖНОСТЬ 0{index + 1}
            </div>
            <h3>{position.title}</h3>
            <p>{position.description}</p>
            <p className="gold" style={{ marginTop: 20 }}>
              Заполнить анкету →
            </p>
          </a>
        ))}
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Перед подачей заявки</h3>
        <p>
          Указывай достоверную информацию. Каждая заявка
          будет рассмотрена уполномоченными сотрудниками.
          Отправка анкеты не гарантирует получение должности.
        </p>
      </div>
    </main>
  );
}
