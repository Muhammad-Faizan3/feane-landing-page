import React from 'react';
import client from '../assets/client1.jpg';
import client2 from '../assets/client2.jpg';

const TestimonialCard = ({ text, name, role, image }) => (
  <div className="testimonial-card">
    <p>{text}</p>
    <h4>{name}</h4>
    <span>{role}</span>
    <div className="avatar">
      <img src={image} alt={name} />
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
      name: "Moana Michell",
      role: "magna aliqua",
      image: client
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
      name: "Mike Hamell",
      role: "magna aliqua",
      image: client2
    }
  ];

  return (
    <div className="testimonials">
      <h2>What Says Our Customers</h2>
      <div className="testimonial-row">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
      <div className="testimonial-nav">
        <div className="nav-btn">&#10094;</div>
        <div className="nav-btn">&#10095;</div>
      </div>
    </div>
  );
};

export default Testimonials;