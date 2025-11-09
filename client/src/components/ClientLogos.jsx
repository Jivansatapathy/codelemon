/* Client Logos component - Displays partner/client company logos in a horizontal row */
import React from 'react';
import './ClientLogos.css';

const ClientLogos = () => {
  // Array of client logo paths - Update these with actual logo paths
  const clientLogos = [
    { name: 'Cipla', image: '/Image/clients/cipla.png' },
    { name: 'IndusInd Bank', image: '/Image/clients/indusind-bank.png' },
    { name: 'Honeywell', image: '/Image/clients/honeywell.png' },
    { name: 'Lyca Mobile', image: '/Image/clients/lyca-mobile.png' },
    { name: 'Konvergence', image: '/Image/clients/konvergence.png' },
    { name: 'Cashpoint', image: '/Image/clients/cashpoint.png' },
    { name: 'TESCO Bank', image: '/Image/clients/tesco-bank.png' },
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
                <img
                  src={client.image}
                  alt={client.name}
                  className="ClientLogos__logo"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;

