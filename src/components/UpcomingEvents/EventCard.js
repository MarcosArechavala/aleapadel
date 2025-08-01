import React from 'react';
import { Card, Button } from 'react-bootstrap';

function EventCard({ event }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={event.image} alt={event.title} style={{ height: '180px', objectFit: 'cover' }} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{event.title}</Card.Title>
        <Card.Text className="text-muted mb-2">
          <i className="bi bi-calendar me-1"></i> {new Date(event.date).toLocaleDateString()}
          <br/>
          <i className="bi bi-clock me-1"></i> {event.time}
        </Card.Text>
        <Card.Text>{event.description}</Card.Text>
        <div className="mt-auto"> {/* Para empujar el botón al final */}
          <Button variant="primary" className="w-100 mt-2">
            Ver Detalles <i className="bi bi-arrow-right"></i>
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default EventCard;