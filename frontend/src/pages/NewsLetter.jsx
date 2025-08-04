
import React, { useState } from "react";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import "./Common.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    // Replace this with your actual API or logic
    console.log("Subscribed with:", email);
    alert("Thank you for subscribing!");

    setEmail("");
  };

  return (
    <div
      className="newsletter-section py-5"
      style={{
        backgroundColor: "#ffd500",
        color: "#000",
      }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col md={8}>
            <h2 className="fw-bold mb-3">Subscribe to Our Newsletter</h2>
            <p className="mb-4">
              Get updates about new interior designs, flooring trends, and exclusive offers.
            </p>
            <Form onSubmit={handleSubscribe}>
              <Row className="align-items-center">
                <Col xs={12} md={8} className="mb-2 mb-md-0">
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="newsletter-input"
                  />
                </Col>
                <Col xs={12} md={4}>
                  <Button
                    type="submit"
                    style={{
                      backgroundColor: "#fff",
                      color: "#000",
                      border: "none",
                      width: "100%",
                    }}
                  >
                    Subscribe
                  </Button>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Newsletter;
