import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { MapPin, MessageCircle, Instagram, Clock, Phone } from "lucide-react";
import { useState } from "react";
import "../../css/Contact.css";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const msg = `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}`;
        window.open(
            `https://wa.me/919993069090?text=${encodeURIComponent(msg)}`,
            "_blank"
        );
    };

    return (
        <>
            {/* Hero */}
            <div className="contact-hero text-center">
                <h1>Contact Us</h1>
                <p>We’re just one message away 💬</p>
            </div>

            <Container className="my-5">
                {/* Contact Cards */}
                <Row className="g-4 mb-5">
                    <Col md={4}>
                        <Card className="contact-card text-center">
                            <MessageCircle className="icon whatsapp" />
                            <h5>WhatsApp</h5>
                            <p>Quick Response</p>
                            <strong>+91 99930 69090</strong>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="contact-card text-center">
                            <Instagram className="icon instagram" />
                            <h5>Instagram</h5>
                            <p>@pranabites_</p>
                            <Button
                                variant="outline-danger"
                                href="https://instagram.com/pranabites_"
                                target="_blank"
                            >
                                Visit Profile
                            </Button>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="contact-card text-center">
                            <MapPin className="icon location" />
                            <h5>Location</h5>
                            <p>Kolhapur, Maharashtra</p>
                            <small>Serving all over India</small>
                        </Card>
                    </Col>
                </Row>

                {/* Form + Info */}
                <Row className="g-5">
                    <Col lg={6}>
                        <Card className="p-4 shadow-sm">
                            <h4 className="mb-3">Send Message</h4>

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Name *</Form.Label>
                                    <Form.Control
                                        name="name"
                                        required
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Phone *</Form.Label>
                                    <Form.Control
                                        name="phone"
                                        required
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Message *</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="message"
                                        required
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Button type="submit" className="w-100 whatsapp-btn">
                                    <MessageCircle size={18} /> Send on WhatsApp
                                </Button>
                            </Form>
                        </Card>
                    </Col>

                    <Col lg={6}>
                        <Card className="p-4 mb-4 order-box">
                            <h4>Quick Order</h4>
                            <p>Start your order instantly on WhatsApp</p>
                            <Button
                                variant="light"
                                href="https://wa.me/919993069090"
                                target="_blank"
                            >
                                Order Now
                            </Button>
                        </Card>

                        <Card className="p-4 shadow-sm">
                            <h5>Business Hours</h5>
                            <p>
                                <Clock size={16} /> Mon–Sat: 10 AM – 8 PM
                            </p>
                            <p>
                                <Clock size={16} /> Sunday: 10 AM – 6 PM
                            </p>
                            <small>
                                <Phone size={14} /> Reply within 30 minutes
                            </small>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
}
