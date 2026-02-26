import React from 'react';
import './Groups.css';

const Groups = () => {
  const offerings = [
    {
      label: 'MEMORIES THAT LAST A LIFETIME',
      title: 'Celebrations',
      description: 'Whether it\'s saying "I do" under a canopy of leafy trees or celebrating a milestone with friends and family, we have all you need for a memorable, moving experience.'
    },
    {
      label: 'INSPIRATION, NATURALLY',
      title: 'Retreats & meetings',
      description: 'From wellness retreats to corporate offsites, our scenic location and dedicated group spaces provide the perfect backdrop for an inspiring and productive experience.'
    },
    {
      label: 'DIY TO WHITE GLOVE SERVICE',
      title: 'Planning & support',
      description: 'We\'re here to bring your event to life at any scale, from a fully curated site takeover to an intimate celebration with DIY touches. Allow us to handle all the details or connect you with our trusted partners.'
    }
  ];

  return (
    <section className="groups" id="groups">
      <div className="container">
        <div className="groups-grid">
          {offerings.map((offering, index) => (
            <div key={index} className="group-card">
              <div className="group-label">{offering.label}</div>
              <h3 className="group-title">{offering.title}</h3>
              <p className="group-text">{offering.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Groups;
