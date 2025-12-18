import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// Глобальные стили: сброс + шрифты
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');
  
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: #0a0e17;
    color: #e6eef5;
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
`;

// Цветовая палитра
const colors = {
  bg: '#0a0e17',
  text: '#e6eef5',
  accentTeal: '#2af5d0',   // бирюзовый (огни взлётной полосы)
  accentGold: '#ffcc5c',   // теплый золотой (закат)
  accentOrange: '#ff8c42', // насыщенный оранжевый
  cardBg: 'rgba(20, 25, 35, 0.7)',
  shadow: 'rgba(42, 245, 208, 0.15)',
};

// Обёртка всей страницы
const PageWrapper = styled.div`
  background: ${colors.bg};
  color: ${colors.text};
  min-height: 100vh;
  padding: 2rem 1.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(circle at 10% 20%, rgba(42, 245, 208, 0.05), transparent 30%),
      radial-gradient(circle at 90% 80%, rgba(255, 204, 92, 0.04), transparent 35%);
    z-index: 0;
    pointer-events: none;
  }

  @media (min-width: 768px) {
    padding: 3rem 3rem;
  }
`;

const Content = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Section = styled.section`
  margin-bottom: 3.5rem;
  padding: 1.8rem;
  background: ${colors.cardBg};
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px ${colors.shadow};
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px ${colors.shadow};
  }

  h2 {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
    color: ${colors.accentGold};
    text-shadow: 0 0 8px rgba(255, 204, 92, 0.2);

    @media (min-width: 768px) {
      font-size: 2.2rem;
    }
  }

  h3 {
    font-size: 1.3rem;
    margin: 1.2rem 0 0.6rem;
    color: ${colors.accentTeal};
  }

  p, ul {
    margin-bottom: 1rem;
    font-size: 1.05rem;
  }

  ul {
    padding-left: 1.4rem;
  }

  li {
    margin-bottom: 0.6rem;
  }

  .highlight {
    color: ${colors.accentOrange};
    font-weight: 600;
  }
`;

const Hero = styled(Section)`
  text-align: center;
  padding: 2.5rem 1.5rem;
  background: linear-gradient(135deg, rgba(10, 14, 23, 0.9), rgba(20, 25, 35, 0.85));
  border: 1px solid rgba(42, 245, 208, 0.15);
  box-shadow: 0 0 30px rgba(42, 245, 208, 0.1);

  h1 {
    font-family: 'Playflex Display', serif;
    font-size: 2.4rem;
    color: ${colors.accentGold};
    margin-bottom: 1.2rem;
    text-shadow: 0 0 12px rgba(255, 204, 92, 0.3);

    @media (min-width: 768px) {
      font-size: 3.2rem;
    }
  }
`;

const ProgramGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ProgramItem = styled.div`
  background: rgba(30, 36, 50, 0.6);
  padding: 1.2rem;
  border-radius: 12px;
  border-left: 3px solid ${colors.accentTeal};

  strong {
    color: ${colors.accentGold};
    display: block;
    margin-bottom: 0.4rem;
  }

  span {
    font-size: 0.95rem;
    color: #c2d0e0;
  }
`;

const CtaButton = styled.button`
  display: block;
  width: 100%;
  max-width: 500px;
  margin: 2rem auto 3rem;
  padding: 1.2rem 2rem;
  font-size: 1.3rem;
  font-weight: 600;
  background: linear-gradient(90deg, ${colors.accentOrange}, ${colors.accentGold});
  color: #0a0e17;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 6px 20px rgba(255, 140, 66, 0.4);
  transition: all 0.3s ease;
  font-family: 'Inter', sans-serif;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(255, 140, 66, 0.6);
    background: linear-gradient(90deg, ${colors.accentGold}, ${colors.accentOrange});
  }

  &:active {
    transform: translateY(0);
  }

  @media (min-width: 768px) {
    font-size: 1.4rem;
    padding: 1.4rem 2.5rem;
  }
`;

const TravelEnglishLanding = () => {
  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        <Content>
          <Hero>
            <h1>Английский для путешествий</h1>
            <p>
              Мечтаете, чтобы ваш ребёнок свободно общался за границей — от заказа кофе до поиска утраченного чемодана? 
              Этот курс научит его реальному разговорному английскому, который пригодится в отпуске, поездках и будущих путешествиях!
            </p>
          </Hero>

          <Section>
            <h2>📌 Для кого курс</h2>
            <p>Первая группа: <span className="highlight">4–5 класс</span><br />
               Вторая группа: <span className="highlight">6–8 класс</span></p>
          </Section>

          <Section>
            <h2>📚 Программа курса</h2>
            <ProgramGrid>
              {[
                { title: '1. Аэропорт без стресса', desc: 'Регистрация, паспортный контроль, вопросы на таможне — всё на английском.' },
                { title: '2. В отеле: заселение и помощь', desc: 'Как попросить сменить номер, вызвать уборку или спросить про Wi-Fi.' },
                { title: '3. Кафе и рестораны', desc: 'Заказ еды, вопросы про аллергены, счёт и чаевые.' },
                { title: '4. На улице: ориентирование и просьбы', desc: 'Как спросить дорогу, вызвать такси или найти аптеку.' },
                { title: '5. Экстренные случаи', desc: 'Потеря вещей, болезнь, помощь полиции — всё это на английском.' },
                { title: '6–8. Туризм и развлечения', desc: 'Покупка билетов, экскурсии, общение с гидами, музеи и парки.' },
                { title: '9. Дружба в путешествиях', desc: 'Как познакомиться с другими детьми или подростками за границей.' },
                { title: '10. Дипломный проект: «Мой идеальный отпуск»', desc: 'Ребёнок планирует воображаемое путешествие и представляет его на английском.' },
              ].map((item, i) => (
                <ProgramItem key={i}>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </ProgramItem>
              ))}
            </ProgramGrid>
          </Section>

          <Section>
            <h2>✨ Почему этот курс особенный?</h2>
            <ul>
              <li>Акцент на <span className="highlight">практическую, живую речь</span>, а не на грамматику ради грамматики.</li>
              <li>Все ситуации — <span className="highlight">из реальной жизни путешественника</span>.</li>
              <li>Интерактивные задания: <span className="highlight">ролевые игры, аудиоситуации, мини-квесты</span>.</li>
              <li>Ребёнок выходит на уровень <span className="highlight">A2–B1 (Pre-Intermediate)</span> за курс.</li>
            </ul>
          </Section>

          <Section>
            <h2>💻 Что потребуется</h2>
            <ul>
              <li>Стационарный компьютер или ноутбук с наушниками и микрофоном</li>
              <li>Стабильный интернет и Zoom</li>
            </ul>
          </Section>

          <Section>
            <h2>🕒 Расписание</h2>
            <p>Четверг, <span className="highlight">15:00 (МСК)</span> — группа 4–5 класс<br />
               Пятница, <span className="highlight">15:30 (МСК)</span> — группа 6–8 класс</p>
          </Section>

          <Section>
            <h2>💳 Стоимость</h2>
            <p>Полный курс (10 уроков): <span className="highlight">12 000 руб</span><br />
               Абонемент: <span className="highlight">1 300 руб / урок</span></p>
          </Section>

          <Section>
            <h2>📢 Набор открыт!</h2>
            <p>
              Группы маленькие — максимум <span className="highlight">6 детей</span>, чтобы каждый получил внимание.<br />
              Места ограничены!<br />
              👉 Запишитесь сейчас — и следующее путешествие станет первым, где ваш ребёнок заговорит по-английски без страха!
            </p>
          </Section>

          <CtaButton onClick={() => alert('Форма записи скоро появится!')}>
            Записаться на курс
          </CtaButton>
        </Content>
      </PageWrapper>
    </>
  );
};

export default TravelEnglishLanding;