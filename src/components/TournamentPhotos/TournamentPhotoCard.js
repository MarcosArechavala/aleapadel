// src/components/TournamentPhotos/TournamentPhotoCard.js
import React from 'react';
import { Card } from 'react-bootstrap';

function TournamentPhotoCard({ photo, onCardClick }) {
  return (
    <Card className="h-100 shadow-sm" style={{ cursor: 'pointer' }} onClick={() => onCardClick(photo)}>
      <Card.Img variant="top" src={photo.thumbnail} alt={photo.title} style={{ height: '200px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title className="h6">{photo.title}</Card.Title>
        <Card.Text className="text-muted small">
          {photo.date}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default TournamentPhotoCard;