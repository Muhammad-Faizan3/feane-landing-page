import React from 'react';
import contactImage from '../assets/about-img.png';

const AboutSection = () => {
  return (
    <div id='about' className="cantainer2">
      <div className="image1">
        <img src={contactImage} alt="About Feane" />
      </div>
      <div className="contact2">
        <h1>We Are Feane</h1>
        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All</p>
        <div className="btn1">
          <button>Read More</button>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;