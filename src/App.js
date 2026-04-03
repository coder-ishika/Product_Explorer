import React, { useEffect, useState } from 'react';
import { Rate } from 'antd';
import 'antd/dist/reset.css'; // Import Ant Design styles
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setItems(data.products);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch data');
        setLoading(false);
        console.error(err);
      });
  }, []);

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Product Explorer</h1>
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      {loading && <div className="loader">Loading...</div>}
      {error && <div className="error">{error}</div>}

      <main className="item-list">
        {!loading && !error && filteredItems.length === 0 && (
          <div className="error">No products found</div>
        )}

        {!loading &&
          !error &&
          filteredItems.map(item => (
            <div key={item.id} className="item-card">
              <div className="image-container">
                <img src={item.thumbnail} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p className="description">{item.description}</p>
              <p className="price">${item.price}</p>
              <Rate disabled allowHalf defaultValue={item.rating / 2} />
            </div>
          ))}
      </main>
    </div>
  );
}

export default App;