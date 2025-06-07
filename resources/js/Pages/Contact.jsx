import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Authenticated from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
const Contact = ({user,auth}) => {

  const styles = {
    contactWrapper: {
      background: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 5px 30px rgba(0,0,0,0.1)',
      height: '85%',
    },
    contactInfo: {
      background: 'linear-gradient(135deg, #0062cc, #0096ff)',
      padding: '40px',
      color: 'white',
      height: '85%',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '25px',
      transition: 'all 0.3s ease',
    },
    contactItemHover: {
      transform: 'translateX(10px)',
    },
    contactIcon: {
      width: '40px',
      height: '40px',
      background: 'rgba(255,255,255,0.2)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '15px',
    },
    socialLinks: {
      marginTop: '30px',
    },
    socialIcon: {
      width: '45px',
      height: '45px',
      color: 'white',
      background: 'rgba(255, 250, 250, 0.2)',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '10px',
      transition: 'all 0.3s ease',
    },
    socialIconHover: {
      background: 'white',
      color: '#0062cc',
      transform: 'translateY(-3px)',
    },
    contactForm: {
      padding: '40px',
    },
    formControl: {
      borderRadius: '10px',
      padding: '12px 15px',
      border: '2px solid #eee',
      transition: 'all 0.3s ease',
    },
    formControlFocus: {
      borderColor: '#0062cc',
      boxShadow: 'none',
    },
    btnSubmit: {
      background: 'linear-gradient(135deg, #0062cc, #0096ff)',
      border: 'none',
      padding: '12px 30px',
      borderRadius: '10px',
      transition: 'all 0.3s ease',
    },
    btnSubmitHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(0,98,204,0.3)',
    },
    mapContainer: {
      height: '200px',
      borderRadius: '10px',
      overflow: 'hidden',
      marginTop: '20px',
    },
  };

  return (
    <Authenticated user={auth.user}>
      <Head title='Contact Us' />
    <div className="container-fluid mx-auto py-5 mt-20">
      <h1 className='text-center my-4 text-primary'>-- GET IN TOUCH --</h1>
      <div className="row justify-content-center">
        <div className="col-lg-10">
      <nav aria-label="breadcrumb ">
                <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">Contact</li>
                </ol>
            </nav>
          <div style={styles.contactWrapper}>
            <div className="row g-0">
              <div className="col-md-5">
                <div style={styles.contactInfo}>
                  <h3 className="mb-4">Get in touch</h3>
                  <p className="mb-4">We'd love to hear from you. Please fill out the form or contact us using the information below.</p>

                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <MapPin size={30} />
                    </div>
                    <div>
                      <h6 className="mb-0">Address</h6>
                      <p className="mb-0">01 BD LAGHOTA RESIDENCE AL YASMINE N B 100<br />SIDI MOUMEN, CASABLANCA</p>
                    </div>
                  </div>

                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <Phone size={30} />
                    </div>
                    <div>
                      <h6 className="mb-0">Phone</h6>
                      <p className="mb-0">+212 6 66 50 40 70</p>
                      <p className="mb-0">+212 5 22 72 94 54</p>
                    </div>
                  </div>

                  <div style={styles.contactItem}>
                    <div style={styles.contactIcon}>
                      <Mail size={30} />
                    </div>
                    <div>
                      <h6 className="mb-0">Email</h6>
                      <p className="mb-0">F5cindustrie@gmail.com</p>
                    </div>
                  </div>

                  <div style={styles.socialLinks} className='text-center fs-6'>
                    <h6 className="mb-3">Follow Us</h6>
                        <a href="#" style={styles.socialIcon}><Facebook size={20} /></a>
                        <a href="#" style={styles.socialIcon}><Twitter size={20} /></a>
                        <a href="#" style={styles.socialIcon}><Linkedin size={20} /></a>
                        <a href="#" style={styles.socialIcon}><Instagram size={20} /></a>
                  </div>
                </div>
              </div>
              
              <div className="col-md-7">
                <div style={styles.contactForm}>
                  <h3 className="mb-4">Send us a message</h3>
                  <form>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-control" placeholder="John" style={styles.formControl} />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Last Name</label>
                        <input type="text" className="form-control" placeholder="Doe" style={styles.formControl} />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" placeholder="john@example.com" style={styles.formControl} />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">Subject</label>
                      <input type="text" className="form-control" placeholder="How can we help?" style={styles.formControl} />
                    </div>
                    
                    <div className="mb-4">
                      <label className="form-label">Message</label>
                      <textarea className="form-control" rows="5" placeholder="Your message here..." style={styles.formControl}></textarea>
                    </div>
                    
                  <div style={styles.mapContainer}>
                    <button type="submit" className="btn btn-submit text-white w-100" style={styles.btnSubmit}>Send Message</button>
                  </div>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </Authenticated>
  );
};

export default Contact;
