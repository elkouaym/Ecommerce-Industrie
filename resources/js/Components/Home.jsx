import Banner from "./Banner";
import Delivery from "./Delivery";
import Features from "./Features";
import Partners from "./Partners";
import Testimonial from "./Testemonials";
import video1 from "../Assest/Bosch_Company_Overview.mp4";
import video2 from "../Assest/INGCO_Rotary_hammer_RH150028.mp4";
import video3 from "../Assest/Discover_the_Next_Generation_of_Husqvarna.mp4";
import img1 from "../Assest/img/téléchargement (1).png";
import img2 from "../Assest/img/téléchargement.png";
import img3 from "../Assest/img/téléchargement (2).png";
import Aos from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';



const Home = () => {

    
      useEffect(() => {
        Aos.init({
          duration: 2000, // animation duration in ms
          once: true,     // whether animation should happen only once
        });
      }, []);

  return (
      <div>


          {/* banner component  */}
          <div className="   flex items-center justify-center rounded-b-3xl">

              <Banner></Banner>
          </div>

          {/* delivery component */}
          <div className="delivery_component w-full mt-[40px] min-h-[#150px]">
              <Delivery></Delivery>
          </div>


          {/* <div className="w-full flex items-center justify-center pb-[80px]"> */}
      <h1 className="text-center mt-4 fw-bold">OUR PARTNERS</h1>
      <h5 className="text-center  fw-bold text-muted">Trusted by leading companies worldwide</h5>
              <Partners></Partners>

                    <div className="container">
                <div className="row align-items-center mb-5">
                  <div className="col-md-6 " data-aos="fade-right">
                    <div className="ratio ratio-16x9">
                      <video className="rounded-5 w-100" autoPlay muted loop>
                        <source src="/videos/Bosch_Company_Overview.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  <div className="col-md-6" data-aos="fade-left">
                  <img src={img2} alt="BOSH Logo" className="mr-3" style={{ width: "200px",height:'100px' }} />
                    <h4 className="text-danger fw-bold mt-3">BOSCH – Trusted Technology Partner</h4>
                    <p className="text-muted mt-3" style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
                        Bosch is one of our key partners, offering world-class tools and innovative industrial solutions.
                        Through this collaboration, we ensure our clients have access to durable and smart technology.
                        Bosch supports our commitment to excellence in industrial supply and automation.
                    </p>
                  </div>
                </div>
              
               
                <div className="row align-items-center mb-5 flex-md-row-reverse">
                  <div className="col-md-6" data-aos="fade-left">
                    <div className="ratio ratio-16x9">
                      <video className="rounded-5 w-100" autoPlay muted loop>
                        <source src={video2} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  <div className="col-md-6" data-aos="fade-right">
                  <img src={img1} alt="BOSH Logo" className="mr-3" style={{ width: "200px", height:'100px' }} />
                    <h4 className="text-warning fw-bold mt-3">INGCO – Power Tools Partnership</h4>
                    <p className="text-muted mt-3" style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
                        INGCO is known for professional-grade tools at unbeatable prices. 
                        As a proud partner, we distribute INGCO products for various industries. 
                        This collaboration brings high-performance tools directly to our customers across all sectors.
                    </p>
                  </div>
                </div>

                <div className="row align-items-center mb-5">
                  <div className="col-md-6" data-aos="fade-right">
                    <div className="ratio ratio-16x9">
                      <video className="rounded-5 w-100" autoPlay muted loop>
                        <source src={video3} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  <div className="col-md-6" data-aos="fade-left">
                  <img src={img3} alt="BOSH Logo" className="mr-3" style={{ width: "300px",height:'100px' }} />
                  <h4 className=" fw-bold mt-3 text-primary">HUSQVARNA – Precision in Outdoor Power Tools</h4>
                    <p className="text-muted mt-3" style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
                    Husqvarna is a global leader in outdoor power products, trusted for its quality, innovation, and performance.
                    Our partnership with Husqvarna enables us to deliver top-tier tools and equipment for landscaping, forestry, and garden care.
                    With Husqvarna, we bring professional-grade solutions that combine durability and efficiency to meet the demands of modern industries.
                    </p>
                  </div>
                </div>
              </div>

              
          {/* </div> */}

          {/* brand component  */}
          {/* <div className="brand flex items-center h-[171px] justify-center w-full mt-8 mb-8">
              <Brand></Brand>
          </div> */}

          {/* features component */}
          <div className="w-full flex items-center justify-center mt-[40px]">
              <Features></Features>
          </div>

          {/* features component */}
          {/* <div className="w-full flex items-center justify-center mb-[80px]">
              <Testimonial></Testimonial>
          </div> */}

          {/* product component  */}


          {/* client say component  */}
          {/* <div className="w-full flex items-center justify-center bg-[#f0f2f3] min-h-[589px] pb-[80px] pt-[80px]">

              <Client></Client>

          </div> */}


          {/* Recent component  */}
          {/* <div className="w-full flex items-center justify-center pb-[80px] pt-[80px]">
              <Recent></Recent>
          </div> */}

      </div>
  );
};

export default Home;