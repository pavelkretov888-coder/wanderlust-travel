import React from 'react';
import { Container, Form, Button } from 'react-bootstrap';

const Contacts = () => (
  <Container className="py-5">
    <h2 className="mb-4">Свяжитесь с нами</h2>
    <p>Есть вопросы по турам? Оставьте заявку!</p>
    <Form className="p-4 bg-white shadow-sm rounded border" style={{ maxWidth: '500px' }}>
      <Form.Group className="mb-3"><Form.Label>Ваше имя</Form.Label><Form.Control type="text" /></Form.Group>
      <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" /></Form.Group>
      <Button variant="primary">Отправить</Button>
    </Form>
  </Container>
);
export default Contacts;