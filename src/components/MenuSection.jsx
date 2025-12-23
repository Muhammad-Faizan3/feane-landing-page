import React from 'react';
import MenuCard from './MenuCard';
import pizza from '../assets/f6.png';
import about from '../assets/f2.png';
import pista from '../assets/f3.png';
import f4 from '../assets/f4.png';
import f5 from '../assets/f5.png';
import f1 from '../assets/f1.png';
import f7 from '../assets/f7.png';
import f8 from '../assets/f8.png';
import f9 from '../assets/f9.png';

const MenuSection = () => {
  const menuItems = [
    [
      { img: pizza, title: 'Delicious Pizza', price: '$20', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: about, title: 'Delicious Burger', price: '$15', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: pista, title: 'Delicious Pizza', price: '$17', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
    ],
    [
      { img: f4, title: 'Delicious Pasta', price: '$20', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: f5, title: 'French Fries', price: '$15', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: f1, title: 'Delicious Pizza', price: '$17', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
    ],
    [
      { img: f7, title: 'Tasty Burger', price: '$20', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: f8, title: 'Tasty Burger', price: '$15', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
      { img: f9, title: 'Delicious Pasta', price: '$17', description: 'Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque' },
    ],
  ];

  const menuCategories = ['All', 'Burger', 'Pizza', 'Pasta', 'Fries'];

  return (
    <div id='Menu' className="main-box">
      <div className="heading">
        <h2>Our Menu</h2>
      </div>
      <ul>
        {menuCategories.map((category, index) => (
          <li key={index}>{category}</li>
        ))}
      </ul>
      
      {menuItems.map((row, rowIndex) => (
        <div key={rowIndex} className="cards">
          {row.map((item, itemIndex) => (
            <MenuCard key={itemIndex} item={item} />
          ))}
        </div>
      ))}
      
      <div className="btn1">
        <button>View More</button>
      </div>
    </div>
  );
};

export default MenuSection;