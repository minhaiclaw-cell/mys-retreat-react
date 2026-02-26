import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      image: '/images/cottages.jpg',
      title: 'Modern cottages',
      description: 'Our fully-equipped cottages are the perfect retreat for rest, inspiration and even a little adventure. They offer everything you need including AC/heat, fresh linens, a full kitchen, private bathroom, comfortable bedding, a workspace and your own outdoor area (hello, fire pit).',
      reverse: false
    },
    {
      image: '/images/hero-2.jpg',
      title: 'Spacious RV sites',
      description: 'Surrounded by expansive woodlands and Himbury Lake, each site is thoughtfully designed with full hookups, level gravel pads, private parking spaces and scenic on-site trails for an easy experience that offers both a sense of privacy and community.',
      reverse: true
    },
    {
      image: '/images/campsite.jpg',
      title: 'Traditional tent camping',
      description: 'Just like classic camping but with modern amenities nearby. From kids\' first big adventure to a cozy reunion with your closest companions, our tent sites are designed to bring people together in the heart of nature.',
      reverse: false
    },
    {
      image: '/images/aerial.jpg',
      title: 'Pet-friendly',
      description: 'Dogs love the outdoors, too, and we\'ve got your four-legged friend covered with essentials like designated pet areas and tie-out cables. Add your pup to your reservation ($15/night), and we\'ll handle the rest. Sorry, but we only allow dogs for now.',
      reverse: true
    }
  ];

  return (
    <section className="features" id="accommodations">
      <div className="container">
        <div className="intro-text">
          <p>MYS Retreat brings a fresh take on the great outdoors—design-forward stays rooted in nature. Here's what makes your stay uniquely rewarding.</p>
        </div>

        {features.map((feature, index) => (
          <div key={index} className={`feature ${feature.reverse ? 'feature-reverse' : ''}`}>
            <div className="feature-image">
              <img src={feature.image} alt={feature.title} />
            </div>
            <div className="feature-content">
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
