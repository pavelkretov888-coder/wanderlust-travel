import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const HeroSlider = () => {
  const settings = { dots: true, infinite: true, speed: 500, slidesToShow: 1, autoplay: true };
  const slideStyle = { height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#007bff', color: 'white', borderRadius: '20px' };

  return (
    <div style={{ width: "90%", margin: "20px auto" }}>
      <Slider {...settings}>
        <div style={slideStyle}><h2>Мальдивы: Рай на земле</h2></div>
        <div style={{...slideStyle, background: '#28a745'}}><h2>Альпы: Покоряйте вершины</h2></div>
      </Slider>
    </div>
  );
};
export default HeroSlider;