import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Aos from 'aos';

const AccordionItem = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState('0px');
  const contentRef = useRef(null);

  const toggleAccordion = () => {
    setIsOpen(prev => !prev);
  };

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
    }
  }, [isOpen]);

    useEffect(() => {
      Aos.init({
        duration: 2000,  
        once: true,    
      });
    }, []);

  return (
    <div className="border rounded-lg mb-2 overflow-hidden transition-all duration-300 ease-in-out" data-aos="fade-up">
      <button
        onClick={toggleAccordion}
        className="flex justify-between items-center w-full p-4 text-left bg-gray-100 hover:bg-gray-200"
      >
        <span className="font-medium">{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className={`transition-all duration-300 ease-in-out overflow-hidden bg-white`}
      >
        <div className="p-4 text-sm opacity-100">{content}</div>
      </div>
    </div>
  );
};


const Accordion = () => {
  const data = [
    {
      title: 'What types of industrial materials do you offer?',
      content: 'We offer a wide range of industrial materials such as mechanical parts, safety equipment, electrical components, tools, and construction supplies.',
    },

    {
      title: 'Do I need an account to place an order?',
      content: 'Yes, you must create an account or log in to add items to your cart and proceed to checkout. This helps us track your orders and delivery preferences.',
    },
    {
      title: 'How does the delivery process work?',
      content: 'Once your order is confirmed, it is prepared and shipped to your provided address. You will receive status updates like "Processing", "Shipped", or "Delivered".',
    },
    {
      title: 'Can I track my orders?',
      content: 'Yes, after placing an order, you can track its status from your account dashboard in the "My Orders" section.',
    },
    {
      title: 'Who manages the stock and product availability?',
      content: 'Our admin team regularly updates product availability and stock levels to ensure accurate information on the website.',
    },
    {
      title: 'Can users leave reviews?',
      content: 'Yes, authenticated users can rate and review products they’ve purchased, helping others make informed decisions.',
    },
  ];
  

  return (
    <div className=" mx-auto mt-10">
      <h1 className="text-center mb-3">Faq's</h1>
      {data.map((item, idx) => (
        <AccordionItem key={idx} {...item} />
      ))}
    </div>
  );
};

export default Accordion;
