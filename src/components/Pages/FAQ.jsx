import React from "react";
import { Container, Row, Col, Accordion, Card, Button } from "react-bootstrap";
import { FaWhatsapp, FaChevronDown } from "react-icons/fa";
import "../../css/FAQ.css";

const FAQ = () => {
    const faqs = [
        {
            question: "What is the shelf life of your products?",
            answer:
                "All our products have a shelf life of 6 months from the date of packaging. We ensure fresh packing and sealed packaging to maintain quality."
        },
        {
            question: "How do I place an order?",
            answer:
                "You can click the 'Order on WhatsApp' button or contact us directly at +91 99930 69090."
        },
        {
            question: "Are your products vegetarian?",
            answer:
                "Yes, all PRANABITES products are 100% vegetarian."
        },
        {
            question: "Do you offer bulk orders?",
            answer:
                "Yes! We provide special pricing for bulk and corporate gifting orders."
        },
        {
            question: "What are your delivery options?",
            answer:
                "We deliver across India. Delivery details are shared via WhatsApp."
        },
        {
            question: "Where are you located?",
            answer:
                "PRANABITES is based in Kolhapur, Maharashtra and ships all over India."
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <div className="faq-hero">
                <Container>
                    <h1>Frequently Asked Questions</h1>
                    <p>Everything you need to know about PRANABITES</p>
                </Container>
            </div>

            {/* FAQ Section */}
            <Container className="py-5">
                <Row className="justify-content-center">
                    <Col md={8}>
                        <Accordion defaultActiveKey="0">
                            {faqs.map((faq, index) => (
                                <Accordion.Item
                                    eventKey={index.toString()}
                                    key={index}
                                    className="faq-item"
                                >
                                    <Accordion.Header>
                                        {faq.question}
                                    </Accordion.Header>
                                    <Accordion.Body>
                                        {faq.answer}
                                    </Accordion.Body>
                                </Accordion.Item>
                            ))}
                        </Accordion>
                    </Col>
                </Row>
            </Container>

            {/* WhatsApp CTA */}
            <div className="faq-whatsapp">
                <Container>
                    <h2>Still Have Questions?</h2>
                    <p>Chat with us on WhatsApp for instant support</p>
                    <Button
                        href="https://wa.me/919993069090"
                        target="_blank"
                        className="whatsapp-btn"
                    >
                        <FaWhatsapp className="me-2" /> Chat on WhatsApp
                    </Button>
                </Container>
            </div>

            {/* Quick Links */}
            <Container className="py-5">
                <h3 className="text-center mb-4">Quick Links</h3>
                <Row>
                    <Col md={4}>
                        <Card className="quick-card">
                            <Card.Body>
                                <Card.Title>Browse Products</Card.Title>
                                <Card.Text>Explore our premium dry fruits</Card.Text>
                                <Button variant="outline-success" href="/shop">
                                    Shop Now
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="quick-card">
                            <Card.Body>
                                <Card.Title>About Us</Card.Title>
                                <Card.Text>Know our journey & values</Card.Text>
                                <Button variant="outline-success" href="/about">
                                    Learn More
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="quick-card">
                            <Card.Body>
                                <Card.Title>Contact Us</Card.Title>
                                <Card.Text>We’d love to hear from you</Card.Text>
                                <Button variant="outline-success" href="/contact">
                                    Contact
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default FAQ;
