import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Do you have parking at each site?',
      answer: 'Yes. Each site has designated parking spaces.'
    },
    {
      question: 'Do sites have AC and heat?',
      answer: 'Yes. Cottages have AC, heat, and hot water. RV sites have electric hookups. Tent sites have access to modern washroom facilities.'
    },
    {
      question: 'Are pets welcome?',
      answer: 'Yes. Dogs are welcome with a $15/night cleaning fee. Add your dog during booking or call us at (249) 888-8980 to update your reservation.'
    },
    {
      question: 'How does check-in work?',
      answer: 'Check-in is at 2:00 PM. All key details will be sent via SMS, so it\'s essential to provide your mobile number when booking. You can also text us throughout your stay for support, special requests or questions.'
    },
    {
      question: 'What should I bring?',
      answer: 'Your site includes essentials like linens (cottages), fire pit, and picnic table. There is a general store on site. We recommend bringing your own food and packing light.'
    },
    {
      question: 'Can I book multiple sites together?',
      answer: 'Yes. Book each site separately, then email us at info@mysretreat.com with your request. We\'ll do our best to accommodate, though site proximity is not guaranteed.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
