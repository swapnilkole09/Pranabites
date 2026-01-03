

import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { FaWhatsapp } from "react-icons/fa";
import FruitImage from "../../../public/Images/Banner2.jpg";

const FruitBanner = () => {
  return (
    <Container fluid className="py-5 bg-success bg-opacity-10">
      <Container>
        <Card className="border-0 shadow-lg rounded-4">
          <Row className="align-items-center g-0">

            {/* Text Section */}
            <Col md={6} className="p-5 text-center text-md-start">
              <h1 className="fw-bold text-success mb-3">
                Eat healthy, stay happy with <span className="text-dark">DryFruits</span>
              </h1>

              <p className="text-muted fs-5 mb-4">
                Fresh, organic and handpicked fruits delivered straight to your home.
              </p>

              <Button
                variant="success"
                size="lg"
                className="px-4 rounded-pill"
                href="https://wa.me/919993069090"
                target="_blank"
              >
                <FaWhatsapp className="me-2 fs-4" />
                Chat on WhatsApp
              </Button>
            </Col>

            {/* Image Section */}
            <Col md={6} className="text-center p-4">
              <img
                src={FruitImage}
                alt="Healthy Fruits"
                className="img-fluid rounded-4 shadow"
              />
            </Col>

          </Row>
        </Card>
      </Container>
    </Container>
  );
};

export default FruitBanner;
