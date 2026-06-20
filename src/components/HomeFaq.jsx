import { useState } from 'react';
import { RevealContainer, RevealItem } from './MotionReveal';
import { faqs } from '../data/constants';
import { FaChevronDown } from 'react-icons/fa';

export default function HomeFaq() {
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  return (
    <section id="faq" className="faq-section" style={{ padding: '0 5% 100px 5%' }}>
      <div className="layout-container">
        <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
          <RevealItem><h2 className="section-title">Everything You Need <span className="hero-highlight">To Know</span></h2></RevealItem>
        </RevealContainer>
        <RevealContainer className="faq-container">
          {faqs.map((faq, index) => (
            <RevealItem key={index}>
              <div className={`ultra-glass-box faq-item ${openFaq === index ? 'open' : ''}`} onClick={() => toggleFaq(index)}>
                <div className="faq-header"><h4 className="faq-question">{faq.question}</h4><div className="faq-icon-wrapper"><FaChevronDown className="faq-icon" /></div></div>
                <div className="faq-answer-wrapper"><div className="faq-answer-inner"><p>{faq.answer}</p></div></div>
              </div>
            </RevealItem>
          ))}
        </RevealContainer>
      </div>
    </section>
  );
}