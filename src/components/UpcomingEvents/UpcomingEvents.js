// src/components/UpcomingEvents/UpcomingEvents.js
import React from 'react';
import { Row, Col } from 'react-bootstrap';
import EventCard from './EventCard';

function UpcomingEvents({ events }) {
  // Ordenar eventos por fecha ascendente para mostrar los más próximos primero
  const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {sortedEvents.map((event) => (
        <Col key={event.id}>
          <EventCard event={event} />
        </Col>
      ))}
    </Row>
  );
}

export default UpcomingEvents;