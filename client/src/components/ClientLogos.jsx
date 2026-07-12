/* Client Logos component - Displays partner/client company logos in a horizontal row */
import React from 'react';
import './ClientLogos.css';

const ClientLogos = () => {
  const clientLogos = [
    { name: 'Cipla' },
    { name: 'IndusInd Bank' },
    { name: 'Honeywell' },
    { name: 'Lyca Mobile' },
    { name: 'Konvergence' },
    { name: 'Cashpoint' },
    { name: 'TESCO Bank' },
  ];

  // Duplicate logos multiple times for seamless infinite scroll from left to right
  const duplicatedLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section className="ClientLogos">
      <div className="container">
        <div className="ClientLogos__scroll-wrapper">
          <div className="ClientLogos__wrapper">
            {duplicatedLogos.map((client, index) => (
              <div key={index} className="ClientLogos__item">
                <span className="ClientLogos__name">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;

