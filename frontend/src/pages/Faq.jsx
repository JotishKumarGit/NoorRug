import React from "react";
import { Accordion, Container } from "react-bootstrap";
import "./Common.css";

const faqData = [
  {
    question: "What types of interior finishing products do you offer?",
    answer:
      "We offer a range including vinyl, wooden, and false flooring, ceilings, and various styles of carpets.",
  },
  {
    question: "Are your carpets handmade?",
    answer:
      "Yes, we provide premium handmade carpets crafted with quality materials and expert artisanship.",
  },
  {
    question: "How can I place an enquiry?",
    answer:
      "Simply click the 'Enquiry' button under any product and submit your details through our WhatsApp-integrated form.",
  },
  {
    question: "Do you offer customization options?",
    answer:
      "Yes! We offer custom designs for flooring, ceiling, and carpets to match your specific interior themes.",
  },
  {
    question: "Are your carpets handmade?",
    answer:
      "Yes, we provide premium handmade carpets crafted with quality materials and expert artisanship.",
  },
  {
    question: "How can I place an enquiry?",
    answer:
      "Simply click the 'Enquiry' button under any product and submit your details through our WhatsApp-integrated form.",
  },
  {
    question: "Do you offer customization options?",
    answer:
      "Yes! We offer custom designs for flooring, ceiling, and carpets to match your specific interior themes.",
  },
];

const Faq = () => {
  return (
    <div className="faq-section py-5"style={{ backgroundColor: "#fff", color: "#000" }}>
      <Container>
        <h2 className="text-center mb-4" style={{ color: "#000" }}>
          Frequently Asked Questions
        </h2>
        <Accordion defaultActiveKey="0" className="faq-accordion">
          {faqData.map((item, idx) => (
            <Accordion.Item eventKey={idx.toString()} key={idx}>
              <Accordion.Header>{item.question}</Accordion.Header>
              <Accordion.Body>{item.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </div>
  );
};

export default Faq;
