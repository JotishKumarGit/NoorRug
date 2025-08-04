import React from "react";
import Slider from "react-slick";
import { Container, Card } from "react-bootstrap";
import "./Common.css";

const testimonials = [
  {
    name: "Amit Shah",
    text: "Excellent quality and beautiful handmade carpets. Their finishing work truly transformed our space!",
    location: "Mumbai, India",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Neha Kapoor",
    text: "The team was professional and attentive. Our wooden flooring turned out exactly as we imagined.",
    location: "Delhi, India",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Rohit Mehra",
    text: "Great service and top-notch ceiling design. Highly recommended for home interiors.",
    location: "Pune, India",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

const Test = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="container-fluid" style={{ background: "linear-gradient(to right, #ffd500, #ffffff)"}}>
      <div
        className="testimonials-section py-5"
      >
        <Container>
          <h2 className="text-center mb-5" style={{ color: "#000" }}>
            What Our Clients Say
          </h2>
          <Slider {...settings}>
            {testimonials.map((testimonial, idx) => (
              <div key={idx}>
                <Card
                  className="testimonial-card mx-3 my-2"
                  style={{ borderColor: "#ffd500", height: "100%" }}
                >
                  <Card.Body className="text-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="rounded-circle mb-3 testimonial-avatar"
                    />
                    <Card.Text>"{testimonial.text}"</Card.Text>
                    <hr />
                    <Card.Title className="mb-0 fw-bold">
                      {testimonial.name}
                    </Card.Title>
                    <Card.Subtitle className="text-muted">
                      {testimonial.location}
                    </Card.Subtitle>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </Slider>
        </Container>
      </div>
    </div>
  );
};

export default Test;
