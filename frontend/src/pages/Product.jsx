import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Common.css";
import { ProductPreviewModal, EnquiryModal } from "../components/models/Model";
import img_1 from "../assets/hand-made-carpets_2.jpg";
import img_2 from "../assets/hand-made-carpets.jpg";

const productData = [
  {
    id: 1,
    title: "Trendy Crop Top",
    description:
      "Stylish and versatile crop top, perfect for casual outings or layering. Made with breathable fabric for all-day comfort.",
    img: img_1,
  },
  {
    id: 2,
    title: "Elegant Brown Dress",
    description:
      "A chic brown outfit that adds elegance to your look. Suitable for both daily wear and special occasions.",
    img: img_2,
  },
];

const Product = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handlePreviewShow = (product) => {
    setSelectedProduct(product);
    setShowPreview(true);
  };

  const handlePreviewClose = () => {
    setShowPreview(false);
    setSelectedProduct(null);
  };

  const handleEnquiryOpen = (product = null) => {
    if (product) setSelectedProduct(product);
    setShowEnquiry(true);
  };

  const handleEnquiryClose = () => {
    setShowEnquiry(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    const phone = "+919696845715";
    const text = `Product: ${selectedProduct?.title}\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const WaLink = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(WaLink, "_blank");
    console.log("data is passed to WhatsApp");
  };

  return (
    <div
      className="container-fluid p-0 py-2"
      style={{ background: "linear-gradient(135deg, #ffd500 0%, #fff 100%)" }}
    >
      <Container className="my-5  ">
        <h4 className="text-center" style={{ color: "#d44848ff " }}>
          Our Interior Finishing Range
        </h4>
        <h2 className="text-center fw-bold mb-4">
          Vinyl, Wooden & False Flooring | Ceilings | Carpets
        </h2>
        <Row className="justify-content-center">
          {productData.map((product) => (
            <Col md={4} sm={6} xs={12} key={product.id} className="mb-4">
              <Card
                className="product-card"
                style={{ backgroundColor: "#fff", border: "2px solid #ffd500" }}
              >
                <div className="image-wrapper">
                  <img
                    src={product.img}
                    alt=""
                    className="base-image"
                    style={{ height: "300px" }}
                  />
                  <img src={product.img} alt="" className="slide-image" />
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-semibold">
                    {product.title}
                  </Card.Title>
                  <Card.Text className="fw-semibold">
                    {product.description}
                  </Card.Text>
                  <div>
                    <Button
                      className="me-3"
                      size="sm"
                      onClick={() => handlePreviewShow(product)}
                      style={{
                        backgroundColor: "#ffd500",
                        borderColor: "#ffd500",
                        color: "#000",
                      }}
                    >
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleEnquiryOpen(product)}
                      style={{
                        backgroundColor: "#ffd500",
                        borderColor: "#ffd500",
                        color: "#000",
                      }}
                    >   
                      Enquiry
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Product Preview Modals */}
        <ProductPreviewModal
          show={showPreview}
          handleClose={handlePreviewClose}
          product={selectedProduct}
          onEnquiryClick={() => {
            handlePreviewClose();
            handleEnquiryOpen();
          }}
        />

        {/* Enquery modal */}
        <EnquiryModal
          show={showEnquiry}
          handleClose={handleEnquiryClose}
          handleSubmit={handleSubmit}
          name={name}
          email={email}
          message={message}
          setName={setName}
          setEmail={setEmail}
          setMessage={setMessage}
          product={selectedProduct}
        />
      </Container>
    </div>
  );
};

export default Product;
