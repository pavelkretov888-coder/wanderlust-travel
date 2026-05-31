import React from 'react';
import { Container, Row, Col, Table, Button } from 'react-bootstrap';
import OfficeMap from '../components/Map/OfficeMap';
import QRCode from 'react-qr-code';
import BookingForm from '../components/BookingForm/BookingForm';
const Contacts = () => {
  
  // Функция для скачивания QR-кода
  const downloadQR = () => {
    const canvas = document.getElementById("qr-code-canvas");
    // Создаем ссылку для скачивания
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "wanderlust-qr.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">Свяжитесь с нами</h2>
      
      <Row>
        <Col md={6}>
          <h4>Оставьте заявку</h4>
          <BookingForm />
        </Col>
        
        <Col md={6}>
          <h4>Наш офис</h4>
          <p>ул. Туристическая, д. 1</p>
          <p>Телефон: <a href="tel:+77000000000">+7 (700) 000-00-00</a></p>
          <p>Email: <a href="mailto:info@wanderlust.com">info@wanderlust.com</a></p>
          
          <Table striped bordered hover className="mt-3">
            <thead><tr><th>День</th><th>Время</th></tr></thead>
            <tbody>
              <tr><td>Пн-Пт</td><td>09:00 - 19:00</td></tr>
              <tr><td>Сб-Вс</td><td>10:00 - 16:00</td></tr>
            </tbody>
          </Table>

          {/* Блок с QR-кодом */}
          <div className="mt-4 text-center">
            <QRCode id="qr-code-canvas" value={window.location.origin} size={150} />
            <p className="mt-2">Сканируйте, чтобы открыть каталог туров</p>
            <Button variant="outline-primary" onClick={downloadQR}>
              Скачать QR
            </Button>
          </div>
        </Col>
      </Row>

      <section className="my-5">
        <h4>Как нас найти на карте</h4>
        <OfficeMap />
        <a 
          href="https://maps.google.com" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-primary mt-3"
        >
          Проложить маршрут в Google Maps
        </a>
      </section>
    </Container>
  );
};

export default Contacts;