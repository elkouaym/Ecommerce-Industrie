import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react'; // Lucide icons
import 'bootstrap/dist/css/bootstrap.min.css';

const faqs = [
  {
    question: 'How do I place an order?',
    answer: 'Simply add your products to the cart and proceed to checkout. You’ll be guided step by step.'
  },
  {
    question: 'Can I track my stock in real-time?',
    answer: 'Yes, stock levels are updated automatically as products are added or removed.'
  },
  {
    question: 'Who can manage stock?',
    answer: 'Only admins have access to stock management features.'
  },
  {
    question: 'How to contact support?',
    answer: 'You can contact support via the contact form or email listed in the footer.'
  }
];

const ZedBot = () => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: 'blue',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          cursor: 'pointer',
          zIndex: 1000,
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}
      >
        {open ? <X size={26} /> : <MessageCircle size={26} />}
      </div>

      {/* Chat Box */}
      {open && (
        <div
          className="card"
          style={{
            position: 'fixed',
            bottom: '100px',
            right: '30px',
            width: '330px',
            height:"400px",
            zIndex: 999,
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
          }}
        >
          <div className="card-header bg-primary text-white">
            🤖 ZedBot – Need Help?
          </div>
          <div className="card-body " style={{  overflowY: 'auto' }}>
            {faqs.map((faq, index) => (
              <div key={index} className="mb-2">
                <button
                  className="btn btn-outline-primary p-3 text-start w-100"
                  onClick={() => toggleFAQ(index)}
                >
                  <strong>{faq.question}</strong> 
                </button>
                {activeIndex === index && (
                  <div className="ttext-muted  m-2">{faq.answer}</div> 
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ZedBot;
