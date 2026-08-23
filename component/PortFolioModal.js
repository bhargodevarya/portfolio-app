import React from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

const PortFolioModal = (props) => {
  return (
    <Modal show={props.show} onHide={props.handleClick}>
      <Modal.Header closeButton>
        <Modal.Title>
          {props.designation} at {props.org}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{props.longDesc}</Modal.Body>
      <Modal.Footer>
        <Button
          variant="secondary"
          onClick={props.handleClick}
          style={{
            backgroundColor: "var(--accent)",
            borderColor: "var(--accent)",
          }}
        >
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PortFolioModal;
