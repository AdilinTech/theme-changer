import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import About from './pages/About';
import Contact from './pages/Contact';
import Header from './component/Header';
import Home from './pages/home';

const App: React.FC = () => {
  const { state } = useTheme();
  const theme = state.current;

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(console.error);
  }, []);

  return (
    <div
      className="theme-transition"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        fontFamily: theme.fontFamily,
        minHeight: '100vh',
        paddingTop: '80px',
        transition: 'all 0.3s ease-in-out',
      }}
    >
      <Header />

      <nav
        style={{
          display: 'flex',
          gap: '1rem',
          padding: '1rem 2rem',
          backgroundColor: theme.colors.card,
          fontFamily: theme.fontFamily,
          position: 'sticky',
          top: '80px',
          zIndex: 999,
        }}
      >
        <Link to="/" style={{ color: theme.colors.text, textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/about" style={{ color: theme.colors.text, textDecoration: 'none' }}>
          About
        </Link>
        <Link to="/contact" style={{ color: theme.colors.text, textDecoration: 'none' }}>
          Contact
        </Link>
      </nav>

      <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Product cards only shown in Theme 3 */}
        {theme.layout === 'grid' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
              marginTop: '2rem',
            }}
          >
            {products.length === 0 ? (
              <p>Loading products...</p>
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  style={{
                    backgroundColor: theme.colors.card,
                    borderRadius: '8px',
                    padding: '1rem',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{ width: '100%', height: '150px', objectFit: 'contain' }}
                  />
                  <h3>{product.title}</h3>
                  <p>${product.price}</p>
                  <button
                    style={{
                      backgroundColor: theme.colors.button,
                      border: 'none',
                      padding: '0.5rem 1rem',
                      color: '#fff',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontFamily: theme.fontFamily,
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
