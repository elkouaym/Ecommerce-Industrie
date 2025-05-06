import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./Navbar";
import video2 from "../Assest/INGCO_Rotary_hammer_RH150028.mp4";
import ingco1 from "../Assest/INGCO_ONE.mp4";
import ingco2 from "../Assest/INGCO_RTWO.mp4";
import Aos from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';


const Banner = ({user}) => {
        
          useEffect(() => {
            Aos.init({
              duration: 10000, // animation duration in ms
              once: true,     // whether animation should happen only once
            });
          }, []);
          
    return (
        <section className="w-full mb-3">
           <div className="navbar-fixed w-full fixed top-0 left-0 z-50">
  </div>
            <div id="carouselExampleIndicators" className="carousel slide w-full carousel-fade" data-bs-ride="carousel">
                {/* Indicators */}
                {/* <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div> */}

                {/* Slides */}
                <div className="carousel-inner">
                    {/* Slide 1 */}
                    {/* <div className="carousel-item active" style={{ height: "100vh", width: "100%", backgroundImage: "url('https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg')", backgroundSize: "cover", backgroundPosition: "center" }}>
                        <div className="overlay d-flex align-items-center justify-content-center h-100 w-100" style={{ background: "rgba(0, 0, 0, 0.5)" }}>
                            <div className="container text-center text-white">
                                <h1 className="fw-bold display-4">Comprehensive Solutions for Every Industry</h1>
                                <p className="fs-5 mt-3">
                                From construction to manufacturing, we stock a wide selection of materials tailored to the needs of professionals. Whether you're building, repairing, or innovating, our materials provide the foundation for success.
                                Explore our catalog, where quality meets reliability, and find the perfect solution to power your next project.
                                </p>
                                <button className="btn btn-primary btn-lg mt-3">Shop Now</button>
                            </div>
                        </div>
                    </div> */}

<div className="carousel-item active" style={{ height: "100vh", width: "100%" }}>
  {/* 🎥 Video background */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="position-absolute top-0 start-0 w-100 h-100"
    style={{ objectFit: "cover", zIndex: "-1" }}
  >
    <source src={video2} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* 🕶️ Dark overlay + content */}
  <div data-aos="fade-right"
    className="overlay d-flex align-items-center justify-content-center h-100 w-100"
    style={{ background: "rgba(0, 0, 0, 0.5)" }}
  >
    <div className="container text-center text-white">
      <h1 className="fw-bold display-4">Comprehensive Solutions for Every Industry</h1>
      <p className="fs-5 mt-3">
        From construction to manufacturing, we stock a wide selection of materials tailored to the needs of professionals. Whether you're building, repairing, or innovating, our materials provide the foundation for success.
        Explore our catalog, where quality meets reliability, and find the perfect solution to power your next project.
      </p>
      <button data-aos="zoom-in" className="btn btn-primary btn-lg mt-3">Shop Now</button>
    </div>
  </div>
</div>


                    {/* Slide 2        https://www.bosch-professional.com/ma/media/country_content/artisan_lp/morocco_mobile_w_fr_webp.webp */}
                    {/* <div className="carousel-item" style={{ height: "100vh", width: "100%", backgroundImage: "url('https://img.freepik.com/photos-gratuite/soudage-arc-acier-chantier-construction_2831-696.jpg?t=st=1742963129~exp=1742966729~hmac=168b8d99db7b1a3ac0972a5a06f93d51d53882f42d20fdec0c79b980550eb6da&w=740')", backgroundSize: "cover", backgroundPosition: "center" }}>
                        <div className="overlay d-flex align-items-center justify-content-center h-100 w-100" style={{ background: "rgba(0, 0, 0, 0.5)" }}>
                            <div className="container text-center text-white">
                                <h1 className="fw-bold display-4">Welding</h1>
                                <p className="fs-5 mt-3">
                                Achieve flawless welding results with our top-tier welding electrodes, machines, and safety equipment. Designed for every level of expertise, our welding products are engineered for precision and reliability.
                                </p>
                                <button className="btn btn-light btn-lg mt-3">Explore Collection</button>
                            </div>
                        </div>
                    </div> */}

<div className="carousel-item" style={{ height: "100vh", width: "100%" }}>
  {/* 🎥 Video background */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="position-absolute top-0 start-0 w-100 h-100"
    style={{ objectFit: "cover", zIndex: "-1" }}
  >
    <source src={ingco1} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* 🕶️ Dark overlay + content */}
  <div
    className="overlay d-flex align-items-center justify-content-center h-100 w-100"
    style={{ background: "rgba(0, 0, 0, 0.5)" }}
  >
    <div className="container text-center text-white ">
    <h1 className="fw-bold display-4">Innovative Materials for Every Project</h1>
    <p className="fs-5 mt-3">
    From small repairs to large-scale constructions, our inventory offers top-tier industrial materials designed to meet the highest standards. Whether you're upgrading machinery or building from the ground up, our products offer unmatched durability and performance.
    Dive into our selection and discover the best materials to help bring your ideas to life.
    </p>

      <button className="btn btn-primary btn-lg mt-3">Shop Now</button>
    </div>
  </div>
</div>

                    {/* Slide 3 */}
                    {/* <div className="carousel-item" style={{ height: "100vh", width: "100%", backgroundImage: "url(' https://www.bosch-professional.com/ma/media/country_content/artisan_lp/morocco_mobile_w_fr_webp.webp')", backgroundSize: "cover", backgroundPosition: "center" }}>
                        <div className="overlay d-flex align-items-center justify-content-center h-100 w-100" style={{ background: "rgba(0, 0, 0, 0.5)" }}>
                            <div className="container text-center text-white">
                                <h1 className="fw-bold display-4">Woodworking </h1>
                                <p className="fs-5 mt-3"> 
                                Enhance your craft with premium-quality wood, adhesives, hardware, and finishing products. Our materials are perfect for both professionals and DIY enthusiasts, delivering unmatched strength and flexibility for your projects.
                                </p>
                                <button className="btn btn-success btn-lg mt-3">Discover More</button>
                            </div>
                        </div>
                    </div> */}

<div className="carousel-item " style={{ height: "100vh", width: "100%" }}>
  {/* 🎥 Video background */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="position-absolute top-0 start-0 w-100 h-100"
    style={{ objectFit: "cover", zIndex: "-1" }}
  >
    <source src={ingco2} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* 🕶️ Dark overlay + content */}
  <div
    className="overlay d-flex align-items-center justify-content-center h-100 w-100"
    style={{ background: "rgba(0, 0, 0, 0.5)" }}
  >
    <div className="container text-center text-white">
    <h1 className="fw-bold display-4">Premium Supplies for All Industries</h1>
    <p className="fs-5 mt-3">
    Serving a wide range of industries, our collection of materials is perfect for every task, from routine maintenance to complex projects. We offer products that ensure efficiency, safety, and reliability in every use case. 
    Browse our extensive catalog and find the right materials to take your work to the next level.
    </p>

      <button className="btn btn-primary btn-lg mt-3">Shop Now</button>
    </div>
  </div>
</div>


                </div>

                {/* Navigation Buttons */}
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </section>
    );
};

export default Banner;
