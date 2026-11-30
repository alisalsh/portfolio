
import styles from './About.module.css';

const aboutCards = [
  {
    className: styles.cardSber,
    title: 'Стажировалась в Сбере\nкак UI/UX-дизайнер',
    description:
      'проектировала виджеты,\nзанималась витриной привилегий\nв Премиальном обслуживании',
    image: '/sberstar.svg',
    imageClass: styles.sberStar,
  },
  {
    className: styles.cardVkusvill,
    title: 'Сотрудничала с сетью\nмагазинов ВкусВилл',
    description:
      'разработала дизайн упаковки,\nсейчас она в серийном производстве',
    image: '/vvrabbit.svg',
    imageClass: styles.vvRabbit,
  },
  {
    className: styles.cardWeb,
    title: 'Сотрудничала\nс Web-3 продуктом',
    description:
      'разработала дизайн приложения\nи пользовательские сценарии',
  },
  {
    className: styles.cardUniversity,
    title: 'Оформляла проекты\nи мероприятия ВУЗа',
    description:
      'а ещё занималась монтажом\nи редактурой в Дирекции мультимедиа',
  },
];

function About() {
  return (
    <section className={styles.about}>
      <h2 className={styles.title}>( обо мне )</h2>

      <div className={styles.grid}>
        {aboutCards.map((card, index) => (
          <article
            className={`${styles.card} ${card.className}`}
            key={index}
          >
            <h3>{card.title}</h3>

            <p className={styles.description}>
              {card.description}
            </p>

            {card.image && (
              <img
                className={card.imageClass}
                src={card.image}
                alt=""
              />
            )}
          </article>
        ))}
      </div>

      <div className={styles.contacts}>
        <a
          className={styles.contact}
          href="https://t.me/alisa_lssh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.contactIcon}>
            <img src="/deeplink.svg" alt="" />
          </span>
          <span>tg: @alisa_lssh</span>
        </a>

        <a
          className={styles.contact}
          href="mailto:alisa.lushina@gmail.com"
        >
          <span className={styles.contactIcon}>
            <img src="/deeplink.svg" alt="" />
          </span>
          <span>alisa.lushina@gmail.com</span>
        </a>
      </div>
    </section>
  );
}

export default About;
