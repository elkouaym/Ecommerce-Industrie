import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Testimonial = () => {
  
  
  const styles = {
    testimonialCard: {
      background: "linear-gradient(145deg,rgb(255, 255, 255),rgb(255, 234, 234))",
      borderRadius: "20px",
      boxShadow: "8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff",
      transition: "transform 0.3s ease",
    },
    testimonialCardHover: {
      transform: "translateY(-5px)",
    },
    quoteIcon: {
      fontSize: "4rem",
      color: "#6366f1",
      opacity: 0.2,
      position: "absolute",
      top: "0",
      start: "0",
      marginTop: "3px",
      marginLeft: "3px",
    },
    avatar: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      objectFit: "cover",
      border: "4px solid #ffffff",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    },
    carouselControl: {
      width: "40px",
      height: "40px",
      backgroundColor: "#6366f1",
      borderRadius: "50%",
      top: "50%",
      transform: "translateY(-50%)",
    },
    carouselControlPrev: {
      left: "-20px",
    },
    carouselControlNext: {
      right: "-20px",
    },
    carouselIndicators: {
      bottom: "-50px",
    },
    carouselIndicatorButton: {
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      backgroundColor: "#fffff",
      opacity: 0.5,
    },
    activeIndicator: {
      opacity: 1,
    },
  };

  return (
    <div className="bg-gray">
      <div className="container-fluid py-5">
        <h2 className="text-center mb-5">What Our Customers Say</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <Carousel id="testimonialCarousel">
              {/* Testimonial Item 1 */}
              <Carousel.Item className="carousel-item">
                <div
                  className="testimonial-card p-4 p-md-5"
                  style={styles.testimonialCard}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <i className="bi bi-quote quote-icon" style={styles.quoteIcon}></i>
                  <div className="text-center mb-4">
                    <img
                      src="https://randomuser.me/api/portraits/women/32.jpg"
                      alt="Avatar"
                      className="avatar mb-3 mx-auto d-block"  // Add mx-auto and d-block here
                      style={styles.avatar}
                    />
                    <h5 className="mb-1">Sophia Rodriguez</h5>
                    <p className="text-muted mb-0">Small Business Owner</p>
                  </div>
                  <p className="lead fw-bold text-center mb-0">
                  "Running a small business means finding reliable suppliers who understand our needs, and this website has been nothing short of amazing. The products are always of great quality, and the pricing is competitive. The customer service team is always responsive and has helped us with bulk orders without any hassle. I’m so grateful for their consistent support, and I look forward to continuing our partnership!"
                  </p>
                </div>
              </Carousel.Item>

              {/* Testimonial Item 2 */}
              <Carousel.Item className="carousel-item">
                <div
                  className="testimonial-card p-4 p-md-5"
                  style={styles.testimonialCard}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <i className="bi bi-quote quote-icon" style={styles.quoteIcon}></i>
                  <div className="text-center mb-4">
                    <img
                      src="https://randomuser.me/api/portraits/men/47.jpg"
                      alt="Avatar"
                      className="avatar mb-3 mx-auto d-block"  // Add mx-auto and d-block here
                      style={styles.avatar}
                    />
                    <h5 className="mb-1">Michael Chen</h5>
                    <p className="text-muted mb-0">Software Engineer</p>
                  </div>
                  <p className="lead fw-bold text-center mb-0">
                  "As a business in the tech industry, we rely on high-quality materials for our projects, 
                  and this e-commerce platform has become our go-to source. From the variety of products to
                   the detailed specifications, I always find exactly what I need. The support team has been
                    fantastic in helping us with special requests and ensuring we receive everything on time. 
                  I highly recommend this website to anyone in need of industrial supplies!"
                  </p>
                </div>
              </Carousel.Item>

              {/* Testimonial Item 3 */}
              <Carousel.Item className="carousel-item">
                <div
                  className="testimonial-card p-4 p-md-5"
                  style={styles.testimonialCard}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <i className="bi bi-quote quote-icon" style={styles.quoteIcon}></i>
                  <div className="text-center mb-4">
                    <img
                      src="https://randomuser.me/api/portraits/women/65.jpg"
                      alt="Avatar"
                      className="avatar mb-3 mx-auto d-block"  // Add mx-auto and d-block here
                      style={styles.avatar}
                    />
                    <h5 className="mb-1">Emma Thompson</h5>
                    <p className="text-muted mb-0">Marketing Manager</p>
                  </div>
                  <p className="lead fw-bold text-center mb-0">
                  "We’ve been sourcing industrial materials from this website for months now, and I can’t 
                  express enough how reliable and efficient their service is. The quality of the products
                   is always top-notch, and the delivery is consistently on time. We’ve streamlined our procurement
                    process thanks to them, and our operations run smoothly. Thank you for being a trusted partner
                     in our business!"
                  </p>
                </div>
              </Carousel.Item>
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
