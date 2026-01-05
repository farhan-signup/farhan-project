import React from 'react';
import cardVite from './assets/card-vite.png';


export default function Card() {
    return (
        <div className="card">
        <img src={cardVite} alt="Denim Jeans" style={{width:"100%"}} />
        <h2>Tailored Jeans</h2>
        <p className="price">$19.99</p>
        <p>Some text about the jeans. Super slim and comfy lorem ipsum lorem jeansum. Lorem jeamsun denim lorem jeansum.</p>
        <p><button>Add to Cart</button></p>
        </div>
    )
}