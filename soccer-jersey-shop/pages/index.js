import { useState } from "react";

const jerseys = [
  { id: 1, name: "Team A Home", price: 59.99, img: "/jersey1.jpg" },
  { id: 2, name: "Team B Away", price: 64.99, img: "/jersey2.jpg" },
  { id: 3, name: "Team C Third", price: 69.99, img: "/jersey3.jpg" },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("");

  const addToCart = (jersey) => {
    setCart([...cart, { ...jersey, customName, customNumber }]);
    setCustomName("");
    setCustomNumber("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-6">Soccer Jersey Shop</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jerseys.map((jersey) => (
          <div key={jersey.id} className="bg-white p-4 rounded shadow">
            <img src={jersey.img} alt={jersey.name} className="w-full h-64 object-cover mb-4 rounded" />
            <h2 className="text-xl font-semibold">{jersey.name}</h2>
            <p className="text-gray-600">${jersey.price}</p>
            <input
              type="text"
              placeholder="Custom Name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="border p-2 w-full mt-2"
            />
            <input
              type="text"
              placeholder="Custom Number"
              value={customNumber}
              onChange={(e) => setCustomNumber(e.target.value)}
              className="border p-2 w-full mt-2"
            />
            <button
              onClick={() => addToCart(jersey)}
              className="mt-3 w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-8">Cart</h2>
      <ul className="mt-4">
        {cart.map((item, index) => (
          <li key={index} className="bg-white p-4 mb-2 rounded shadow">
            {item.name} - ${item.price} <br />
            Custom: {item.customName} #{item.customNumber}
          </li>
        ))}
      </ul>
    </div>
  );
}