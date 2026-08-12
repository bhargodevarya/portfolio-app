import React from "react";
import Modal from "react-bootstrap/Modal";

const PortFolioModal = (props) => {
  return (
    <Modal
      show={props.show}
      onHide={props.handleClick}
      className="portfolio-modal"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {props.designation} at {props.org}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{props.longDesc}</Modal.Body>
    </Modal>
  );
};

export default PortFolioModal;
