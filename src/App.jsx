import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('nexaCart')) || [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem('nexaWishlist')) || [];
  });

  const [showWishlist, setShowWishlist] = useState(false);

  // Authentication states
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('nexaUser')) || null;
  });

  const [authData, setAuthData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // Coupon states
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  // Automatically save cart
  useEffect(() => {
    localStorage.setItem('nexaCart', JSON.stringify(cart));
  }, [cart]);

  // Automatically save wishlist
  useEffect(() => {
    localStorage.setItem('nexaWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Product list
  const products = [
    {
      id: 1,
      name: 'Premium Headphones',
      category: 'Electronics',
      price: 2499,
      rating: 4.8,
      reviews: 245,
      stock: 25,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
    },
    {
      id: 2,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 3299,
      rating: 4.6,
      reviews: 189,
      stock: 3,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
    },
    {
      id: 3,
      name: 'Classic Sneakers',
      category: 'Fashion',
      price: 1999,
      rating: 4.5,
      reviews: 156,
      stock: 0,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
    },
    {
      id: 4,
      name: 'Premium Backpack',
      category: 'Accessories',
      price: 1599,
      rating: 4.7,
      reviews: 98,
      stock: 18,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'
    },
    {
      id: 5,
      name: 'Modern Camera',
      category: 'Electronics',
      price: 4599,
      rating: 4.8,
      reviews: 210,
      stock: 12,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'
    },
    {
      id: 6,
      name: 'Designer Sunglasses',
      category: 'Fashion',
      price: 1299,
      rating: 4.4,
      reviews: 87,
      stock: 2,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600'
    },
    {
      id: 7,
      name: 'Wireless Speaker',
      category: 'Electronics',
      price: 2199,
      rating: 4.6,
      reviews: 134,
      stock: 30,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'
    },
    {
      id: 8,
      name: 'Luxury Perfume',
      category: 'Beauty',
      price: 1799,
      rating: 4.7,
      reviews: 112,
      stock: 7,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600'
    }
  ];

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Cart calculations
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Add product to cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    const currentQuantity = existingProduct
      ? existingProduct.quantity
      : 0;

    if (currentQuantity >= product.stock) {
      alert('Sorry! No more stock available.');
      return;
    }

    if (existingProduct) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart((previousCart) => [
        ...previousCart,
        { ...product, quantity: 1 }
      ]);
    }
  };

  // Add or remove product from wishlist
  const toggleWishlist = (product) => {
    setWishlist((previousWishlist) => {
      const exists = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return previousWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...previousWishlist, product];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const product = products.find(
      (item) => item.id === id
    );

    const cartItem = cart.find(
      (item) => item.id === id
    );

    if (!product || !cartItem) return;

    if (cartItem.quantity >= product.stock) {
      alert('Maximum available stock reached!');
      return;
    }

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // Handle login and signup
  const handleAuthentication = (event) => {
    event.preventDefault();

    if (!authData.email || !authData.password) {
      alert('Please fill in all required fields!');
      return;
    }

    if (isSignup && !authData.name.trim()) {
      alert('Please enter your name!');
      return;
    }

    const loggedInUser = {
      name: isSignup
        ? authData.name
        : authData.email.split('@')[0],
      email: authData.email
    };

    localStorage.setItem(
      'nexaUser',
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);
    setIsAuthOpen(false);

    setAuthData({
      name: '',
      email: '',
      password: ''
    });

    alert(
      isSignup
        ? 'Account created successfully!'
        : 'Welcome back to NEXA CART!'
    );
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('nexaUser');
    setUser(null);
    setIsProfileOpen(false);
    alert('You have been logged out!');
  };

  // Apply coupon
  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    if (cart.length === 0) {
      setCouponMessage('Add products to your cart first!');
      return;
    }

    if (code === 'NEXA10') {
      setDiscount(totalAmount * 0.10);
      setCouponMessage('10% discount applied!');
    } else if (code === 'SAVE20') {
      setDiscount(totalAmount * 0.20);
      setCouponMessage('20% discount applied!');
    } else if (code === 'FLAT200') {
      setDiscount(Math.min(200, totalAmount));
      setCouponMessage('₹200 discount applied!');
    } else {
      setDiscount(0);
      setCouponMessage('Invalid coupon code!');
    }
  };

  return (
    <div className="app">

      {/* Announcement */}
      <div className="announcement">
        ✨ SPECIAL OFFER — Enjoy amazing deals on your favourite products!
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          NEXA<span>CART.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">

          <button
            className="login-btn"
            onClick={() => {
              if (user) {
                setIsProfileOpen(true);
              } else {
                setIsAuthOpen(true);
              }
            }}
          >
            {user ? `👤 ${user.name}` : '👤 Login'}
          </button>

          <button
            aria-label="Search"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            ⌕
          </button>

          <button
            aria-label="Wishlist"
            onClick={() => setShowWishlist(!showWishlist)}
          >
            ❤️ {wishlist.length}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
          >
            🛒 Cart ({cartCount})
          </button>

        </div>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="tagline">
            THE FUTURE OF ONLINE SHOPPING
          </div>

          <h1>
            SHOP SMART.
            <br />
            LIVE <span>BETTER.</span>
          </h1>

          <p className="hero-description">
            Discover amazing products, explore exciting collections
            and experience shopping like never before.
          </p>

          <a href="#products" className="shop-button">
            EXPLORE COLLECTION →
          </a>

          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <p>Products</p>
            </div>

            <div>
              <strong>10K+</strong>
              <p>Happy Customers</p>
            </div>

            <div>
              <strong>24/7</strong>
              <p>Support</p>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <div className="hero-icon">🛍️</div>
          </div>

          <div className="floating-card">
            ✨ Your style. Your choice.
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div>🚚 <span>Fast Delivery</span></div>
        <div>🔒 <span>Secure Shopping</span></div>
        <div>💎 <span>Premium Quality</span></div>
        <div>🎧 <span>24/7 Support</span></div>
      </section>

      {/* Introduction */}
      <section className="intro" id="about">
        <p>DISCOVER THE DIFFERENCE</p>

        <h2>
          Everything You Love, <span>In One Place.</span>
        </h2>

        <p>
          Explore our handpicked collection of products made for your lifestyle.
        </p>
      </section>

      {/* Products section */}
      <section className="products-section" id="products">

        {/* Wishlist panel */}
        {showWishlist && (
          <div
            className="cart-overlay"
            onClick={() => setShowWishlist(false)}
          >
            <div
              className="cart-panel"
              onClick={(event) => event.stopPropagation()}
            >

              <div className="cart-header">
                <h2>My Wishlist ❤️</h2>

                <button
                  className="close-cart"
                  onClick={() => setShowWishlist(false)}
                >
                  ×
                </button>
              </div>

              <p className="cart-subtitle">
                {wishlist.length} favourite products
              </p>

              <div className="cart-items">
                {wishlist.length === 0 ? (
                  <div className="empty-cart">
                    <div>♡</div>
                    <h3>Your wishlist is empty!</h3>
                    <p>Add your favourite products here.</p>

                    <button
                      onClick={() => setShowWishlist(false)}
                    >
                      Explore Products
                    </button>
                  </div>
                ) : (
                  wishlist.map((product) => (
                    <div className="cart-item" key={product.id}>

                      <img
                        src={product.image}
                        alt={product.name}
                      />

                      <div className="cart-item-info">
                        <h4>{product.name}</h4>

                        <p>
                          ₹{product.price.toLocaleString('en-IN')}
                        </p>

                        <button
                          className="remove-btn"
                          onClick={() => toggleWishlist(product)}
                        >
                          Remove from Wishlist
                        </button>

                        <button
                          className="add-btn"
                          onClick={() => addToCart(product)}
                        >
                          + Add to Cart
                        </button>
                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          </div>
        )}

        {/* Search */}
        {isSearchOpen && (
          <div className="search-container">

            <input
              type="text"
              placeholder="Search products or categories..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              autoFocus
            />

            <button onClick={() => setSearchTerm('')}>
              Clear
            </button>

          </div>
        )}

        <div className="section-heading">
          <div>
            <p>OUR COLLECTION</p>
            <h2>Trending Products</h2>
          </div>

          <span className="product-count">
            {filteredProducts.length} PRODUCTS
          </span>
        </div>

        <div className="product-grid">

          {filteredProducts.length === 0 && (
            <p className="no-results">
              No products found. Try another search!
            </p>
          )}

          {filteredProducts.map((product) => {

            const remaining = product.stock -
              (cart.find((item) => item.id === product.id)?.quantity || 0);

            return (
              <div className="product-card" key={product.id}>

                <div
                  className="product-image"
                  onClick={() => setSelectedProduct(product)}
                  style={{ cursor: 'pointer' }}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <button
                    type="button"
                    className="wishlist-heart"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleWishlist(product);
                    }}
                  >
                    {wishlist.some((item) => item.id === product.id)
                      ? '❤️'
                      : '♡'}
                  </button>

                </div>

                <div className="product-info">

                  <span className="category">
                    {product.category}
                  </span>

                  <h3
                    onClick={() => setSelectedProduct(product)}
                    style={{ cursor: 'pointer' }}
                  >
                    {product.name}
                  </h3>

                  <div
                    className={`stock-status ${
                      remaining === 0
                        ? 'out-stock'
                        : remaining <= 3
                          ? 'low-stock'
                          : 'in-stock'
                    }`}
                  >
                    {remaining === 0
                      ? '● Out of Stock'
                      : remaining <= 3
                        ? `● Only ${remaining} left!`
                        : `● In Stock: ${remaining} items`}
                  </div>

                  <div className="product-rating">
                    <span className="stars">★★★★★</span>

                    <span className="rating-number">
                      {product.rating}
                    </span>

                    <span className="review-count">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="product-bottom">

                    <span className="price">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>

                    <button
                      className="add-btn"
                      onClick={() => addToCart(product)}
                      disabled={remaining === 0}
                    >
                      + Add
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Footer */}
      <footer>
        <h2>
          NEXA<span>CART.</span>
        </h2>

        <p>
          Shopping made smarter. © 2026 NEXA CART.
        </p>
      </footer>

      {/* Profile popup */}
      {isProfileOpen && user && (
        <div
          className="auth-overlay"
          onClick={() => setIsProfileOpen(false)}
        >
          <div
            className="auth-card profile-card"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="auth-close"
              onClick={() => setIsProfileOpen(false)}
            >
              ×
            </button>

            <div className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <h2>My Account</h2>

            <p>Welcome to NEXA CART!</p>

            <div className="profile-details">

              <div>
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>

            </div>

            <button
              className="auth-submit"
              onClick={handleLogout}
            >
              LOG OUT
            </button>

          </div>
        </div>
      )}

      {/* Product details popup */}
      {selectedProduct && (
        <div
          className="product-detail-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-detail-card"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="detail-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="detail-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="detail-info">

              <span className="category">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <div className="product-rating">

                <span className="stars">★★★★★</span>

                <span className="rating-number">
                  {selectedProduct.rating || '4.5'}
                </span>

                <span className="review-count">
                  ({selectedProduct.reviews || 120} reviews)
                </span>

              </div>

              <h2 className="detail-price">
                ₹{selectedProduct.price.toLocaleString('en-IN')}
              </h2>

              <p className="detail-description">
                Experience premium quality and exceptional
                performance with {selectedProduct.name}.
                A perfect choice for your everyday lifestyle.
              </p>

              <div className={`stock-status ${
                selectedProduct.stock -
                  (cart.find((item) => item.id === selectedProduct.id)?.quantity || 0) === 0
                  ? 'out-stock'
                  : 'in-stock'
              }`}>
                {selectedProduct.stock -
                  (cart.find((item) => item.id === selectedProduct.id)?.quantity || 0) === 0
                  ? '● Out of Stock'
                  : `● ${
                      selectedProduct.stock -
                      (cart.find((item) => item.id === selectedProduct.id)?.quantity || 0)
                    } Items Available`}
              </div>

              <button
                className="detail-cart-btn"
                disabled={
                  selectedProduct.stock -
                  (cart.find((item) => item.id === selectedProduct.id)?.quantity || 0) === 0
                }
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                + ADD TO CART
              </button>

              <button
                className="detail-wishlist-btn"
                onClick={() => toggleWishlist(selectedProduct)}
              >
                ♡ ADD TO WISHLIST
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Login and signup popup */}
      {isAuthOpen && (
        <div
          className="auth-overlay"
          onClick={() => setIsAuthOpen(false)}
        >
          <div
            className="auth-card"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="auth-close"
              onClick={() => setIsAuthOpen(false)}
            >
              ×
            </button>

            <div className="auth-logo">
              NEXA<span>CART.</span>
            </div>

            <h2>
              {isSignup ? 'Create Account' : 'Welcome Back!'}
            </h2>

            <p>
              {isSignup
                ? 'Join us and discover amazing products.'
                : 'Login to continue your shopping journey.'}
            </p>

            <form onSubmit={handleAuthentication}>

              {isSignup && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authData.name}
                  onChange={(event) =>
                    setAuthData({
                      ...authData,
                      name: event.target.value
                    })
                  }
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={authData.email}
                onChange={(event) =>
                  setAuthData({
                    ...authData,
                    email: event.target.value
                  })
                }
                required
              />

              <div className="password-field">

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={authData.password}
                  onChange={(event) =>
                    setAuthData({
                      ...authData,
                      password: event.target.value
                    })
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>

              </div>

              <button
                type="submit"
                className="auth-submit"
              >
                {isSignup ? 'CREATE ACCOUNT' : 'LOGIN NOW'}
              </button>

            </form>

            <div className="auth-switch">

              {isSignup
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? 'Login' : 'Sign Up'}
              </button>

            </div>

          </div>
        </div>
      )}

      {/* Shopping cart popup */}
      {isCartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setIsCartOpen(false)}
        >

          <div
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="cart-header">

              <h2>My Shopping Cart</h2>

              <button
                className="close-cart"
                onClick={() => setIsCartOpen(false)}
              >
                ×
              </button>

            </div>

            <p className="cart-subtitle">
              {cartCount} items in your cart
            </p>

            <div className="cart-items">

              {cart.length === 0 ? (
                <div className="empty-cart">

                  <div>🛒</div>

                  <h3>Your cart is empty!</h3>

                  <p>Discover something amazing today.</p>

                  <button onClick={() => setIsCartOpen(false)}>
                    Continue Shopping
                  </button>

                </div>
              ) : (
                cart.map((product) => (
                  <div className="cart-item" key={product.id}>

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div className="cart-item-info">

                      <h4>{product.name}</h4>

                      <p>
                        ₹{(
                          product.price * product.quantity
                        ).toLocaleString('en-IN')}
                      </p>

                      <div className="quantity-controls">

                        <button
                          onClick={() => decreaseQuantity(product.id)}
                        >
                          −
                        </button>

                        <span>{product.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(product.id)}
                        >
                          +
                        </button>

                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>

            {/* Coupon and cart summary */}
            {cart.length > 0 && (
              <div className="cart-footer">

                <div className="coupon-section">

                  <h3>🎁 Special Offers</h3>

                  <div className="coupon-input">

                    <input
                      type="text"
                      placeholder="Enter promo code"
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value)}
                    />

                    <button onClick={applyCoupon}>
                      Apply
                    </button>

                  </div>

                  <p className="coupon-message">
                    {couponMessage}
                  </p>

                  <div className="available-coupons">
                    <p>✨ NEXA10 - Get 10% OFF</p>
                    <p>🔥 SAVE20 - Get 20% OFF</p>
                    <p>🎁 FLAT200 - Get ₹200 OFF</p>
                  </div>

                </div>

                <div className="cart-total">
                  <span>Subtotal</span>

                  <strong>
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </strong>
                </div>

                <div className="cart-total">
                  <span>Discount</span>

                  <strong className="discount-amount">
                    -₹{discount.toFixed(2)}
                  </strong>
                </div>

                <div className="cart-total">
                  <span>Final Amount</span>

                  <strong>
                    ₹{Math.max(0, totalAmount - discount).toFixed(2)}
                  </strong>
                </div>

                <button className="checkout-btn">
                  PROCEED TO CHECKOUT →
                </button>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default App;