import React from 'react';
import ItemCard from './ItemCard';

const ItemList = ({ items }) => {
  if (items.length === 0) return <p>No items found</p>;

  return (
    <div className="item-list">
      {items.map(item => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemList;