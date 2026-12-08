
const news = [
  {
    category: "ОБЪЯВЛЕНИЕ",
    date: "Главное",
    title: "Добро пожаловать в Dima Community!",
    description:
      "Рады приветствовать тебя в нашем сообществе. Ознакомься с правилами, участвуй в жизни проекта и предлагай свои идеи."
  },
  {
    category: "НАБОР",
    date: "Команда",
    title: "Открыт набор в администрацию",
    description:
      "Ты можешь подать заявку на должность модератора или администратора через специальный раздел сайта."
  },
  {
    category: "НОВОСТИ",
    date: "Обновления",
    title: "Развитие сообщества",
    description:
      "Мы продолжаем улучшать Dima Community. Следи за новостями и объявлениями проекта."
  }
];

export default function NewsPage() {
  return (
    <main className="container">
      <header className="header">
        <a className="logo" href="/">DIMA COMMUNITY</a>
      </header>

      <section className="hero">
        <p className="eyebrow">DIMA COMMUNITY</p>
        <h1>Новости и <span className="gold">объявления</span></h1>
        <p>Все важные события нашего сообщества в одном месте.</p>
      </section>

      <section className="section">
        <div className="cards">
          {news.map((item, index) => (
            <article className="card" key={index}>
              <p className="eyebrow">{item.category}</p>
              <p className="gold">{item.date}</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        Dima Community · Новости проекта
      </footer>
    </main>
  );
}
