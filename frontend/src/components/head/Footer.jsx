import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import "./Head.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="text-center text-md-start">
          {/* Company Info */}
          <Col md={4} className="mb-4">
            <h5 className="footer-title">About Us</h5>
            <p className="footer-text">
              We specialize in high-quality interior solutions like carpets,
              ceilings, and flooring. Serving homes and businesses since 2023.
            </p>
          </Col>

          {/* Contact Info */}
          <Col md={4} className="mb-4">
            <h5 className="footer-title">Contact Us</h5>
            <ul className="footer-list">
              <li>
                <FaEnvelope className="footer-icon" />nrcreationfaishal@gmail.com
              </li>
              <li>
                <FaPhone className="footer-icon" /> +91 9696845715
              </li>
              <li>
                <FaMapMarkerAlt className="footer-icon" /> ALAM PUR NAI BASTI  BHADOHI UTTAR PRADESH, INDIA, 221401.
              </li>
            </ul>
          </Col>

          {/* Social Links */}
          <Col md={4} className="mb-4">
            <h5 className="footer-title">Follow Us</h5>
            <div className="footer-social">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
            </div>
          </Col>
        </Row>

        {/* Footer Bottom */}
        <Row>
          <Col className="text-center mt-3">
            <p className="footer-bottom">
              &copy; {new Date().getFullYear()} NOOR RUG CREATION All rights reserved.
            </p>
            <p>Design By <a href="https://trade4export.com/" >Trade4Export</a></p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
