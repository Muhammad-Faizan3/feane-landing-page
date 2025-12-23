import React from 'react';
import { CartIcon } from './Icons';

const MenuCard = ({ item }) => {
  return (
    <div className="card">
      <div className="card-img">
        <img src={item.img} alt={item.title} />
      </div>
      <div className="card-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="price-cart">
          <span className="price">{item.price}</span>
          <div className="cart">
            <CartIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;