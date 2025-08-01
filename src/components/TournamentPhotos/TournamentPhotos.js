// src/components/TournamentPhotos/TournamentPhotos.js
import React, { useState } from 'react';
import { Row, Col, Modal, Image } from 'react-bootstrap';
import TournamentPhotoCard from './TournamentPhotoCard';

function TournamentPhotos({ photos }) {
  const [showModal, setShowModal] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(null);

  const handleShow = (photo) => {
    setCurrentPhoto(photo);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentPhoto(null);
  };

  return (
    <>
      <Row xs={1} md={2} lg={4} className="g-4">
        {photos.map((photo) => (
          <Col key={photo.id}>
            <TournamentPhotoCard photo={photo} onCardClick={handleShow} />
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{currentPhoto?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentPhoto && <Image src={currentPhoto.src} fluid alt={currentPhoto.title} />}
          <p className="mt-3 text-muted">{currentPhoto?.description}</p>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default TournamentPhotos;