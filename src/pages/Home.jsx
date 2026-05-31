import React from 'react';
import { Container } from 'react-bootstrap';
import HeroSlider from '../components/Slider/HeroSlider';
import CountdownTimer from '../components/Home/CountdownTimer';
import Reviews from '../components/Home/Reviews';

const Home = () => {
  // Установите дату окончания акции (например, через 10 дней от текущего момента)
  const promoDate = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);

  return (
    <>
      {/* 1. Герой-слайдер (п. 3.1 ТЗ) */}
      <HeroSlider />

      <Container className="my-5">
        {/* 2. Таймер акции (п. 3.4 ТЗ) */}
        <section className="text-center mb-5">
          <h2>До конца акции осталось:</h2>
          <CountdownTimer targetDate={promoDate} />
        </section>

        {/* 3. Отзывы (п. 3.5 ТЗ) */}
        <section className="mb-5">
          <Reviews />
        </section>

        {/* Дополнительный контент можно добавить здесь */}
        <section className="text-center">
          <h3>Добро пожаловать в Wanderlust!</h3>
          <p>Мы предлагаем лучшие туры по всему миру.</p>
        </section>
      </Container>
    </>
  );
};

export default Home;