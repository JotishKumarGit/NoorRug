import React from 'react';
import { Code,  Smartphone,  Globe,  ShoppingCart,  BarChart3,  Headphones, Zap, Shield} from 'lucide-react';

const Service = () => {


  const services = [
    {
      id: 1,
      icon: <Code size={48} />,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
      features: ["Responsive Design", "Fast Loading", "SEO Optimized"]
    },
    {
      id: 2,
      icon: <Smartphone size={48} />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android with intuitive user interfaces.",
      features: ["iOS & Android", "Cross-Platform", "User-Friendly"]
    },
    {
      id: 3,
      icon: <Globe size={48} />,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to boost your online presence and reach your target audience.",
      features: ["Social Media", "SEO/SEM", "Content Strategy"]
    },
    {
      id: 4,
      icon: <ShoppingCart size={48} />,
      title: "E-Commerce Solutions",
      description: "Complete e-commerce platforms with secure payment gateways and inventory management systems.",
      features: ["Secure Payments", "Inventory Management", "Order Tracking"]
    },
    {
      id: 5,
      icon: <BarChart3 size={48} />,
      title: "Data Analytics",
      description: "Transform your data into actionable insights with advanced analytics and reporting solutions.",
      features: ["Real-time Reports", "Data Visualization", "Business Intelligence"]
    },
    {
      id: 6,
      icon: <Headphones size={48} />,
      title: "24/7 Support",
      description: "Round-the-clock technical support and maintenance services to keep your systems running smoothly.",
      features: ["24/7 Availability", "Quick Response", "Expert Team"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white py-5">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-5">
          <div className="d-flex justify-content-center align-items-center mb-4">
            <div className="bg-warning rounded-circle p-3 me-3">
              <Zap className="text-white" size={32} />
            </div>
            <h1 className="display-4 fw-bold text-dark mb-0">Our Services</h1>
          </div>
          <p className="lead text-muted mb-0 mx-auto" style={{maxWidth: '600px'}}>
            We provide comprehensive digital solutions to help your business grow and succeed in the modern marketplace.
          </p>
        </div>

        {/* Services Grid */}
        <div className="row g-4 mb-5">
          {services.map((service) => (
            <div key={service.id} className="col-lg-4 col-md-6">
              <div 
                className="card h-100 border-0 shadow-sm position-relative overflow-hidden"
                style={{
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(255, 193, 7, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                }}
              >
                {/* Yellow accent bar */}
                <div 
                  className="position-absolute top-0 start-0 w-100 bg-warning" 
                  style={{height: '4px'}}
                ></div>
                
                <div className="card-body p-4">
                  {/* Icon */}
                  <div className="mb-3">
                    <div 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle bg-warning text-white"
                      style={{width: '80px', height: '80px'}}
                    >
                      {service.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="card-title fw-bold text-dark mb-3">
                    {service.title}
                  </h4>

                  {/* Description */}
                  <p className="card-text text-muted mb-4">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4">
                    {service.features.map((feature, index) => (
                      <div key={index} className="d-flex align-items-center mb-2">
                        <div 
                          className="bg-warning rounded-circle me-2 d-flex align-items-center justify-content-center"
                          style={{width: '8px', height: '8px'}}
                        ></div>
                        <small className="text-muted">{feature}</small>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button 
                    className="btn btn-outline-warning w-100 fw-semibold"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ffc107';
                      e.target.style.borderColor = '#ffc107';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.borderColor = '#ffc107';
                      e.target.style.color = '#ffc107';
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div 
              className="card border-0 text-center text-white position-relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #ffc107 0%, #ffb300 100%)',
                borderRadius: '20px'
              }}
            >
              {/* Background Pattern */}
              <div 
                className="position-absolute top-0 start-0 w-100 h-100 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              ></div>
              
              <div className="card-body p-5 position-relative">
                <div className="mb-4">
                  <Shield size={64} className="text-white mb-3" />
                  <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
                  <p className="mb-4 opacity-90">
                    Let's discuss your project and create something amazing together. 
                    Our team is ready to bring your vision to life.
                  </p>
                </div>
                
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                  <button 
                    className="btn btn-light btn-lg px-4 fw-semibold"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    Start Your Project
                  </button>
                  <button 
                    className="btn btn-outline-light btn-lg px-4 fw-semibold"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;