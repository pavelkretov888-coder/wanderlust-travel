import React from 'react';
import Slider from 'react-slick';
import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Импортируем Link для навигации
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
  };

  const slides = [
    { title: 'Откройте Мальдивы', subtitle: 'Ваш идеальный пляжный отдых', img: '/img/maldives.jpg' },
    { title: 'Адреналин в Альпах', subtitle: 'Лучшие экстремальные маршруты', img: '/img/alps.jpg' },
    { title: 'Романтика Парижа', subtitle: 'Почувствуйте магию Франции', img: '/img/paris.jpg' }
  ];

  return (
    <div className="hero-slider" style={{ marginBottom: '40px' }}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} style={{ position: 'relative', height: '500px', overflow: 'hidden' }}>
            {/* Картинка */}
            <img 
              src={slide.img} 
              alt={slide.title} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                zIndex: -1 
              }} 
            />
            
            {/* Текстовый слой */}
            <div style={{ 
              height: '100%', 
              background: 'rgba(0,0,0,0.4)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: '#fff', 
              textAlign: 'center' 
            }}>
              <Container>
                <h1 className="display-3 fw-bold">{slide.title}</h1>
                <p className="lead mb-4">{slide.subtitle}</p>
                
                {/* Кнопка с переходом на страницу туров */}
                <Link to="/tours" style={{ textDecoration: 'none' }}>
                  <Button variant="warning" size="lg">Забронировать</Button>
                </Link>
              </Container>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;