import React from 'react';

const SERVICES = [
  {
    title: 'Complimentary engraving',
    body: 'Hand engraving on rings, bands and signets, offered on every order.'
  },
  {
    title: 'Resizing and care',
    body: 'Lifetime resizing, polishing and stone-setting checks in the workshop.'
  },
  {
    title: 'Book an appointment',
    body: 'A private viewing with an advisor, in the boutique or by video call.'
  }
];

/** A quiet strip of service promises, the way a maison closes its landing page. */
const Services = () => (
  <section className="mn-section">
    <div className="mn-services">
      {SERVICES.map(service => (
        <div key={service.title}>
          <h4>{service.title}</h4>
          <p>{service.body}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
