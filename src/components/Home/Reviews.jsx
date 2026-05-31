import React from 'react';
import Slider from 'react-slick';
import { Container, Card } from 'react-bootstrap';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const reviews = [
  { name: "Анна", text: "Лучший круиз в моей жизни!", rating: 5, tag: "Круиз" },
  { name: "Иван", text: "Экстрим в Непале был на высоте.", rating: 5, tag: "Экстрим" },
  { name: "Мария", text: "Мальдивы — это настоящий рай.", rating: 4, tag: "Пляжный отдых" },
  { name: "Алексей", text: "Экскурсии в Риме очень познавательны.", rating: 5, tag: "Экскурсии" },
  { name: "Ольга", text: "Сервис на 5 звезд!", rating: 5, tag: "Пляжный отдых" }
];

const Reviews = () => {
  const settings = { dots: true, infinite: true, speed: 500, slidesToShow: 3, slidesToScroll: 1, autoplay: true };
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Отзывы путешественников</h2>
      <Slider {...settings}>
        {reviews.map((r, i) => (
          <div key={i} className="p-2">
            <Card>
              <Card.Body>
                <Card.Title>{r.name}</Card.Title>
                <Card.Text>{r.text}</Card.Text>
                <div className="text-warning">{'★'.repeat(r.rating)}</div>
                <small className="text-primary">#{r.tag}</small>
              </Card.Body>
            </Card>
          </div>
        ))}
      </Slider>
    </Container>
  );
};
export default Reviews;