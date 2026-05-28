import React from 'react';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';

// Импортируем картинки из папки assets
import maldivesImg from '../assets/images/maldives.jpg';
import alpsImg from '../assets/images/alps.jpg';
import parisImg from '../assets/images/paris.jpg';
import tokyoImg from '../assets/images/tokyo.jpg';
import romeImg from '../assets/images/rome.jpg';
import nyImg from '../assets/images/ny.jpg';
const Tours = () => {
  const tours = [
    { title: 'Мальдивы', desc: 'Райские пляжи.', price: 'от $1500', img: maldivesImg },
    { title: 'Альпы', desc: 'Горнолыжные курорты.', price: 'от $900', img: alpsImg },
    { title: 'Париж', desc: 'Эйфелева башня.', price: 'от $1200', img: parisImg },
    { title: 'Токио', desc: 'Футуристический город.', price: 'от $2000', img: tokyoImg },
    { title: 'Рим', desc: 'Колизей.', price: 'от $1100', img: romeImg },
    { title: 'Нью-Йорк', desc: 'Таймс-сквер.', price: 'от $1800', img: nyImg }
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5" style={{ color: '#0d6efd' }}>Наши популярные туры</h2>
      <Row>
        {tours.map((tour, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <Card.Img 
                  variant="top" 
                  src={tour.img} 
                  style={{ height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <Card.Body className="d-flex flex-column">
                <Card.Title style={{ color: '#0d6efd' }}>{tour.title}</Card.Title>
                <Card.Text className="text-muted flex-grow-1">{tour.desc}</Card.Text>
                <Card.Subtitle className="mb-3 fw-bold">{tour.price}</Card.Subtitle>
                <Button variant="primary" className="mt-auto shadow-sm">Подробнее</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Tours;