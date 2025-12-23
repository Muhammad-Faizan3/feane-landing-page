import React from 'react';
import about from '../assets/f2.png';
import o2 from '../assets/o2.jpg';

const PromoBox = ({ image, alt, title, discount }) => (
  <div className="box1">
    <div className="image">
      <img src={image} alt={alt} width={100} />
    </div>
    <div className="text">
      <h2>{title}</h2>
      <h3>
        <span>{discount}% </span>
        off
      </h3>
      <div className="btn1">
        <button>Order Now</button>
      </div>
    </div>
  </div>
);

const PromoBoxes = () => {
  const promos = [
    { image: about, alt: "Tasty Thursdays", title: "Tasty Thursdays", discount: 20 },
    { image: o2, alt: "Pizza Days", title: "Pizza Days", discount: 15 }
  ];

  return (
    <div className="boxs">
      {promos.map((promo, index) => (
        <PromoBox key={index} {...promo} />
      ))}
    </div>
  );
};

export default PromoBoxes;