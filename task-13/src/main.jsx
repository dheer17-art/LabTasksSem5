import { createRoot } from 'react-dom/client';
import './style.css';

const products = [
  {
    title: 'Desk Lamp',
    image: 'https://picsum.photos/seed/desk-lamp/640/420',
    description: 'A warm, adjustable light for focused work and reading.',
  },
  {
    title: 'Travel Backpack',
    image: 'https://picsum.photos/seed/travel-backpack/640/420',
    description: 'A lightweight everyday bag with room for all your essentials.',
  },
  {
    title: 'Ceramic Planter',
    image: 'https://picsum.photos/seed/ceramic-planter/640/420',
    description: 'A simple, modern home for your favorite indoor plants.',
  },
];

function ProductCard({ image, title, description }) {
  return (
    <article className="product-card">
      <img src={image} alt={title} />
      <div className="product-card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Task 13 · React Props</p>
        <h1>Featured products</h1>
        <p>One reusable card component, rendered with different product data.</p>
      </header>
      <section className="product-grid" aria-label="Featured products">
        {products.map((product) => (
          <ProductCard key={product.title} {...product} />
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
