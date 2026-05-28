import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPlaneDeparture, FaWallet, FaShieldAlt } from 'react-icons/fa';
import HeroSlider from '../components/Slider/HeroSlider';

const Home = () => (
  <div className="content-wrapper">
    <HeroSlider />
    
    {/* Секция с фото на фоне */}
    <div style={{ 
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://picsum.photos/1600/600?nature)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '100px 20px',
      color: 'white',
      textAlign: 'center',
      marginBottom: '50px'
    }}>
      <h1 className="display-3 fw-bold">Мир ждет вас</h1>
      <p className="lead fs-3">Путешествуйте с комфортом и Wanderlust</p>
    </div>

    <Container className="py-5">
      <Row className="g-4 mb-5">
        <Col md={4}><div className="p-4 shadow-sm text-center"><FaPlaneDeparture size={40} color="#0d6efd" className="mb-3"/><h3>Выбор</h3><p>500+ направлений.</p></div></Col>
        <Col md={4}><div className="p-4 shadow-sm text-center"><FaWallet size={40} color="#0d6efd" className="mb-3"/><h3>Цены</h3><p>Честно и прозрачно.</p></div></Col>
        <Col md={4}><div className="p-4 shadow-sm text-center"><FaShieldAlt size={40} color="#0d6efd" className="mb-3"/><h3>Надежность</h3><p>С 2016 года.</p></div></Col>
      </Row>
    </Container>
  </div>
);

export default Home;