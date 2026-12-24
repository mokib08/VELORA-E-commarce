import { useState } from "react";
import '../../style/page/service/Service.scss'

const FAQS = [
  [
    'How long does delivery take?',
    'Orders are typically prepared within 1–2 business days. Delivery timing depends on your destination.',
  ],
  [
    'Can I return an item?',
    'Yes. Unworn items in their original condition can be returned within 30 days of delivery.',
  ],
  [
    'How do I choose the right size?',
    'Use the size selector on each product page. If you are between sizes, consider the fit notes in the product details.',
  ],
  [
    'How can I contact support?',
    'Send us a message through the contact form below. Our support team aims to respond within one business day.',
  ],
];

const Service = () => {
  const [open, setOpen] = useState(0)

  return (
    <div className="inner-page service-page">
      <div className="page-banner">
        <span className="eyebrow">Here to hepl</span>
        <h1>Customer care</h1>
        <p>Good service should feel as effortless as good style.</p>
      </div>

      <div className="service-cards">
        <div>
          <i className="ri-truck-line" />
          <h3>Shipping & delivery</h3>
          <p>Clear updates and careful delivery from checkout to your door.</p>
        </div>


        <div>
          <i className="ri-arrow-go-back-line" />
          <h3>Easy returns</h3>
          <p>Changed your mind? Our simple return policy has you covered.</p>
        </div>

        <div>
          <i className="ri-customer-service-2-line" />
          <h3>Personal support</h3>
          <p>Questions about an item or order? We are happy to help.</p>
        </div>
      </div>

      <section className="faq-section">
        <span className="eyebrow">Need to know</span>
        <h2>Frequently asked questions</h2>

        <div className="faq-list">
          {FAQS.map(([question, answer], index) => {
            const isOpen = open === index;

            return (
              <div className="faq-item" key={question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{question}</span>
                  <i className={isOpen ? 'ri-subtract-line' : 'ri-add-line'} />
                </button>
                {isOpen && <p>{answer}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="contact-strip">
        <div>
          <span className="eyebrow">Still need a hand?</span>
          <h2>We are just a message away.</h2>
          <p>Write to hello@velora.com and we will get back to you.</p>
        </div>
        <a className="button button--dark" href="mailto:hello@clothing.example">
          Contact us <i className="ri-arrow-right-line" />
        </a>
      </section>

    </div>
  )
}

export default Service
