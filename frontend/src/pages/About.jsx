import React, { useState, useEffect } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "500+", label: "Happy Clients", icon: "👥" },
    { number: "1000+", label: "Projects Completed", icon: "📊" },
    { number: "50+", label: "Team Members", icon: "🚀" },
    { number: "5+", label: "Years Experience", icon: "⭐" },
  ];

  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description:
        "We embrace cutting-edge technologies and creative solutions to deliver exceptional results.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description:
        "We believe in working together with our clients to achieve shared goals and success.",
    },
    {
      icon: "🎯",
      title: "Excellence",
      description:
        "We strive for perfection in every project, ensuring quality and attention to detail.",
    },
    {
      icon: "🌟",
      title: "Integrity",
      description:
        "We maintain the highest standards of honesty and transparency in all our interactions.",
    },
  ];

  return (
    <div className="about-us-section">
      <style jsx>{`
        .about-us-section {
          font-family: "Arial", sans-serif;
          overflow-x: hidden;
        }

        .hero-section {
          background: linear-gradient(
            135deg,
            #ffd700 0%,
            #fff8dc 50%,
            #ffffe0 100%
          );
          min-height: 60vh;
          position: relative;
        }

        .hero-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23000" opacity="0.02"/><circle cx="75" cy="75" r="1" fill="%23000" opacity="0.02"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          opacity: 0.3;
        }

        .fade-in-up {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }

        .fade-in-up.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .stat-card {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.2);
          border: 2px solid #ffd700;
          transition: all 0.3s ease;
          margin-bottom: 2rem;
        }

        .stat-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(255, 215, 0, 0.3);
        }

        .value-card {
          background: linear-gradient(145deg, #ffffff 0%, #fffef7 100%);
          border-radius: 20px;
          padding: 2rem;
          border: 3px solid #ffd700;
          transition: all 0.3s ease;
          height: 100%;
          margin-bottom: 2rem;
        }

        .value-card:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 35px rgba(255, 215, 0, 0.4);
          border-color: #ffa500;
        }

        .section-title {
          color: #333;
          font-weight: 700;
          margin-bottom: 3rem;
          position: relative;
        }

        .section-title::after {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
        }

        .btn-custom {
          background: linear-gradient(45deg, #ffd700, #ffa500);
          border: none;
          color: #333;
          font-weight: 600;
          padding: 12px 30px;
          border-radius: 25px;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .btn-custom:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(255, 215, 0, 0.4);
          color: #333;
        }

        .timeline-item {
          background: white;
          border-left: 4px solid #ffd700;
          padding: 1.5rem;
          margin-bottom: 2rem;
          border-radius: 0 10px 10px 0;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .icon-wrapper {
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1rem;
          box-shadow: 0 8px 20px rgba(255, 215, 0, 0.3);
        }

        .team-section {
          background: linear-gradient(135deg, #fffef7 0%, #fff8dc 100%);
          padding: 5rem 0;
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: 50vh;
          }

          .stat-card,
          .value-card {
            margin-bottom: 1.5rem;
          }

          h1 {
            font-size: 2.5rem !important;
          }

          h2 {
            font-size: 2rem !important;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center">
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div
                className={`fade-in-up ${isVisible.hero ? "visible" : ""}`}
                id="hero"
                data-animate
              >
                <h1 className="display-5 fw-bold text-dark mb-4">
                  About Our Company
                </h1>
                <p className="lead text-dark mb-4">
                  WE ARE MANUFACTURER OF HAND TUFTED NAD KNOTTED AND FLAT WEIVE
                  AND HANDLOOM KNOTTED ETC
                </p>
                <ul>
                    <li>We Are Exporter</li>
                    <li>We Are Manufacturer</li>
                    <li>We Are Supplier</li>
                </ul>
                <button className="btn btn-custom btn-lg me-3">
               <a href="/about" className="text-decoration-none text-black">Learn More</a>
                </button>
                <button className="btn btn-outline-dark btn-lg">
                <a href="/about" className="text-decoration-none text-black">Contact Us</a>
                </button>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className={`fade-in-up ${isVisible.heroImage ? "visible" : ""}`}
                id="heroImage"
                data-animate
                style={{ animationDelay: "0.3s" }}
              >
                <div className="text-center">
                  <div
                    style={{
                      width: "300px",
                      height: "300px",
                      background: "linear-gradient(45deg, #FFD700, #FFA500)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "6rem",
                      margin: "0 auto",
                      boxShadow: "0 20px 40px rgba(255, 215, 0, 0.3)",
                    }}
                  >
                    🏢
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <div className="row">
            {stats.map((stat, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div
                  className={`stat-card text-center fade-in-up ${
                    isVisible[`stat-${index}`] ? "visible" : ""
                  }`}
                  id={`stat-${index}`}
                  data-animate
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="icon-wrapper">{stat.icon}</div>
                  <h3 className="fw-bold text-dark mb-2">{stat.number}</h3>
                  <p className="text-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div
                className={`fade-in-up ${isVisible.mission ? "visible" : ""}`}
                id="mission"
                data-animate
              >
                <h2 className="section-title text-center">Our Mission</h2>
                <div className="timeline-item">
                  <h4 className="fw-bold text-dark mb-3">
                    Empowering Businesses
                  </h4>
                  <p className="text-muted">
                    Our mission is to empower businesses of all sizes with
                    innovative technology solutions that drive growth,
                    efficiency, and success. We believe in creating sustainable
                    value through strategic partnerships and cutting-edge
                    solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className={`fade-in-up ${isVisible.vision ? "visible" : ""}`}
                id="vision"
                data-animate
                style={{ animationDelay: "0.2s" }}
              >
                <h2 className="section-title text-center">Our Vision</h2>
                <div className="timeline-item">
                  <h4 className="fw-bold text-dark mb-3">Leading Innovation</h4>
                  <p className="text-muted">
                    To be the leading provider of innovative technology
                    solutions, recognized for our commitment to quality,
                    creativity, and client satisfaction. We envision a future
                    where technology seamlessly integrates with business needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Values Section */}
      <section className="team-section">
        <div className="container">
          <div
            className={`fade-in-up ${isVisible.valuesTitle ? "visible" : ""}`}
            id="valuesTitle"
            data-animate
          >
            <h2 className="section-title text-center">Our Core Values</h2>
          </div>
          <div className="row">
            {values.map((value, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div
                  className={`value-card text-center fade-in-up ${
                    isVisible[`value-${index}`] ? "visible" : ""
                  }`}
                  id={`value-${index}`}
                  data-animate
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="icon-wrapper">{value.icon}</div>
                  <h4 className="fw-bold text-dark mb-3">{value.title}</h4>
                  <p className="text-muted">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="py-5"
        style={{
          background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <div
                className={`fade-in-up ${isVisible.cta ? "visible" : ""}`}
                id="cta"
                data-animate
              >
                <h2 className="fw-bold text-dark mb-4">
                  Ready to Work With Us?
                </h2>
                <p className="lead text-dark mb-4">
                  Let's collaborate to bring your vision to life. Contact us
                  today to discuss how we can help transform your business.
                </p>
                <button className="btn btn-dark btn-lg me-3">
                  Get Started
                </button>
                <button className="btn btn-outline-dark btn-lg">
                 Enquery Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
