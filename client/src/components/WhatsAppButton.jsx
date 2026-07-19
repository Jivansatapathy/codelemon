/* Floating WhatsApp button - fixed bottom-right on every public page, opens a chat with the business number */
import React from 'react';
import './WhatsAppButton.css';

const WHATSAPP_NUMBER = '919831453360';

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noopener noreferrer"
    className="WhatsAppButton"
    aria-label="Chat with us on WhatsApp"
  >
    <i className="fab fa-whatsapp"></i>
  </a>
);

export default WhatsAppButton;
