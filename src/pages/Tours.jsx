import React from 'react';
import { Card, Button, Container, Row, Col } from 'react-bootstrap';

const Tours = () => {
  const tours = [
    { title: 'Мальдивы', desc: 'Райские пляжи.', price: 'от $1500', img: '/img/maldives.jpg', isPromo: true },
    { title: 'Альпы', desc: 'Горнолыжные курорты.', price: 'от $900', img: '/img/alps.jpg' },
    { title: 'Париж', desc: 'Эйфелева башня.', price: 'от $1200', img: '/img/paris.jpg' },
    { title: 'Токио', desc: 'Футуристический город.', price: 'от $2000', img: '/img/tokyo.jpg' },
    { title: 'Рим', desc: 'Колизей.', price: 'от $1100', img: '/img/rome.jpg' },
    { title: 'Нью-Йорк', desc: 'Таймс-сквер.', price: 'от $1800', img: '/img/ny.jpg' }
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">Наши популярные туры</h2>
      <Row>
        {tours.map((tour, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <div style={{ position: 'relative' }}>
                <Card.Img 
                  variant="top" 
                  src={tour.img} 
                  style={{ height: '200px', objectFit: 'cover' }} 
                />
                {tour.isPromo && (
                  <span style={{
                    position: 'absolute', top: '10px', left: '10px',
                    backgroundColor: 'red', color: 'white', padding: '5px 10px', borderRadius: '5px', fontSize: '0.8rem'
                  }}>
                    Акция!
                  </span>
                )}
              </div>
              <Card.Body>
                <Card.Title>{tour.title}</Card.Title>
                <Card.Text>{tour.desc}</Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{tour.price}</h5>
                  <Button variant="primary">Подробнее</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Tours;