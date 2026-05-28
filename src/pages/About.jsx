import React from 'react';
import { Container } from 'react-bootstrap';

const About = () => {
  return (
    <Container className="py-5">
      <h2 className="mb-4">О нас</h2>
      <p className="lead">Wanderlust Travel — ваш надежный проводник в мире незабываемых путешествий.</p>
      <p>Мы работаем с 2026 года и помогли тысячам туристов открыть новые горизонты. Наша миссия — делать качественный отдых доступным для каждого.</p>
      <ul className="mt-4">
        <li>Более 100 эксклюзивных маршрутов</li>
        <li>Круглосуточная поддержка 24/7</li>
        <li>Лучшие цены на отели и перелеты</li>
      </ul>
    </Container>
  );
};

export default About;