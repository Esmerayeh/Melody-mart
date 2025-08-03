// === FILE: frontend/src/pages/Home.js ===
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products').then(res => setProducts(res.data));
  }, []);

  return (
    <div className="bg-gradient-to-br from-purple-700 to-black min-h-screen text-white font-rock-salt">
      <div className="text-center py-10">
        <h1 className="text-5xl font-orbitron animate-spin-slow">MelodyMart</h1>
        <p className="text-lg mt-2">Where every sound is a purchase away</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {products.map(p => (
          <div key={p._id} className="bg-white text-black rounded-xl p-4 shadow-lg">
            <img src={p.image} alt={p.title} className="rounded mb-2" />
            <h2 className="font-bold text-xl">{p.title}</h2>
            <p className="text-sm">{p.description}</p>
            <div className="mt-2 text-lg font-semibold">${p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

