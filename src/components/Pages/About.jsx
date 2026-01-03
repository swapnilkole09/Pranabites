import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaHeart, FaBullseye, FaAward, FaUsers } from "react-icons/fa";
import "../../css/About.css";

const About = () => {
    return (
        <div className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <Container className="text-center">
                    <h1>About PRANABITES</h1>
                    <p>Making healthy snacking tasty, one bite at a time</p>
                </Container>
            </section>

            {/* OUR STORY */}
            <section className="py-5">
                <Container>
                    <Row className="align-items-center">
                        <Col md={6} className="mb-4">
                            <img
                                src="https://i.pinimg.com/736x/27/7f/35/277f35c52c8af10c0c11c92ba9c05c15.jpg"
                                alt="Our Story"
                                className="img-fluid rounded shadow story-img"
                            />
                        </Col>

                        <Col md={6}>
                            <h2 className="section-title">Our Story</h2>
                            <p>
                                Born in the heart of Kolhapur, Maharashtra, PRANABITES started with a simple belief:
                                healthy snacking doesn’t have to be boring.
                            </p>
                            <p>
                                We transform premium dry fruits into exciting, flavorful snacks using traditional
                                and international flavors.
                            </p>
                            <p>
                                Today, PRANABITES stands for quality, innovation, and joyful healthy snacking.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* OUR VALUES */}
            <section className="values-section">
                <Container>
                    <h2 className="section-title text-center mb-5">Our Values</h2>
                    <Row>
                        <Col md={3} sm={6} className="mb-4">
                            <Card className="value-card text-center">
                                <FaAward className="value-icon text-warning" />
                                <h5>Quality First</h5>
                                <p>We never compromise on ingredients or product quality</p>
                            </Card>
                        </Col>

                        <Col md={3} sm={6} className="mb-4">
                            <Card className="value-card text-center">
                                <FaHeart className="value-icon text-success" />
                                <h5>Made with Love</h5>
                                <p>Every product is crafted with passion and care</p>
                            </Card>
                        </Col>

                        <Col md={3} sm={6} className="mb-4">
                            <Card className="value-card text-center">
                                <FaBullseye className="value-icon text-primary" />
                                <h5>Innovation</h5>
                                <p>Unique and exciting flavor combinations</p>
                            </Card>
                        </Col>

                        <Col md={3} sm={6} className="mb-4">
                            <Card className="value-card text-center">
                                <FaUsers className="value-icon text-purple" />
                                <h5>Customer Focus</h5>
                                <p>Your health & satisfaction come first</p>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* OUR MISSION */}
            <section className="py-5 bg-light">
                <Container className="text-center">
                    <h2 className="section-title">Our Mission</h2>
                    <p className="mission-text">
                        To make healthy snacking delightful by offering premium flavored dry fruits that are
                        nutritious, delicious, and accessible to everyone.
                    </p>
                    <div className="mission-badge">
                        “Healthy Snacking, Full of Flavor”
                    </div>
                </Container>
            </section>

            {/* WHY CHOOSE US */}
            <section className="choose-us">
                <Container>
                    <h2 className="section-title text-center text-white mb-5">
                        Why Choose PRANABITES?
                    </h2>
                    <Row className="text-center text-white">
                        <Col md={4}>
                            <h1>100%</h1>
                            <p>Vegetarian Products</p>
                        </Col>
                        <Col md={4}>
                            <h1>6M</h1>
                            <p>Shelf Life Guarantee</p>
                        </Col>
                        <Col md={4}>
                            <h1>Premium</h1>
                            <p>Quality Ingredients</p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* CTA */}
            <section className="py-5 text-center">
                <Container>
                    <h2 className="section-title">Experience the PRANABITES Difference</h2>
                    <p className="text-muted mb-4">
                        Join our growing family of happy customers and enjoy healthy snacking
                    </p>
                    <Button
                        href="https://wa.me/919993069090"
                        target="_blank"
                        variant="success"
                        size="lg"
                        className="rounded-pill px-5"
                    >
                        Get in Touch on WhatsApp
                    </Button>
                </Container>
            </section>

        </div>
    );
};

export default About;
