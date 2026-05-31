import React, { useState } from 'react';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const BookingForm = () => {
  const [success, setSuccess] = useState(false);

  // Схема валидации
  const validationSchema = Yup.object({
    name: Yup.string().min(2, 'Минимум 2 символа').max(50, 'Максимум 50 символов').required('Обязательно'),
    phone: Yup.string().matches(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 'Формат: +7 (XXX) XXX-XX-XX').required('Обязательно'),
    email: Yup.string().email('Неверный email').required('Обязательно'),
    direction: Yup.string().required('Выберите направление'),
    date: Yup.date()
      .min(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 'Дата должна быть минимум через 7 дней')
      .required('Обязательно'),
    tourists: Yup.number().min(1, 'Мин. 1').max(10, 'Макс. 10').required('Обязательно'),
    comment: Yup.string().max(500, 'Макс. 500 символов'),
    terms: Yup.bool().oneOf([true], 'Необходимо согласие')
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      phone: '',
      email: '',
      direction: '',
      date: '',
      tourists: 1,
      comment: '',
      terms: false
    },
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting, resetForm }) => {
      // Имитация отправки
      setTimeout(() => {
        setSuccess(true);
        setSubmitting(false);
        resetForm();
        setTimeout(() => setSuccess(false), 3000);
      }, 1500);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} className="p-4 bg-light rounded shadow-sm">
      {success && <Alert variant="success">Заявка успешно отправлена!</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Имя</Form.Label>
        <Form.Control name="name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.name && formik.errors.name} />
        <Form.Control.Feedback type="invalid">{formik.errors.name}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Телефон</Form.Label>
        <Form.Control name="phone" placeholder="+7 (XXX) XXX-XX-XX" value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.phone && formik.errors.phone} />
        <Form.Control.Feedback type="invalid">{formik.errors.phone}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control name="email" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.email && formik.errors.email} />
        <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Направление</Form.Label>
        <Form.Select name="direction" value={formik.values.direction} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.direction && formik.errors.direction}>
          <option value="">Выберите...</option>
          <option value="beach">Пляжный отдых</option>
          <option value="excursion">Экскурсии</option>
          <option value="extreme">Экстрим</option>
          <option value="cruise">Круизы</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{formik.errors.direction}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Дата вылета</Form.Label>
        <Form.Control type="date" name="date" value={formik.values.date} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.date && formik.errors.date} />
        <Form.Control.Feedback type="invalid">{formik.errors.date}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Количество туристов</Form.Label>
        <Form.Control type="number" name="tourists" value={formik.values.tourists} onChange={formik.handleChange} onBlur={formik.handleBlur} isInvalid={formik.touched.tourists && formik.errors.tourists} />
        <Form.Control.Feedback type="invalid">{formik.errors.tourists}</Form.Control.Feedback>
      </Form.Group>

      <Form.Check type="checkbox" name="terms" label="Согласен с политикой обработки данных" checked={formik.values.terms} onChange={formik.handleChange} isInvalid={formik.touched.terms && formik.errors.terms} feedback={formik.errors.terms} feedbackType="invalid" />

      <Button variant="primary" type="submit" disabled={!formik.isValid || formik.isSubmitting} className="mt-3">
        {formik.isSubmitting ? <Spinner size="sm" animation="border" /> : 'Забронировать'}
      </Button>
    </Form>
  );
};

export default BookingForm;