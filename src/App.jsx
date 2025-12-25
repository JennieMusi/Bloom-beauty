import { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Star, 
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  Heart,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronDown,
  User,
  Search,
  Filter,
  Calendar,
  CheckCircle,
  Shield,
  Truck,
  RefreshCw,
  Eye,
  ShoppingCart,
  LogOut,
  Settings,
  Home,
  Package,
  Scissors,
  CreditCard,
  MessageCircle,
  Bell,
  TrendingUp,
  Users,
  DollarSign,
  BarChart
} from 'lucide-react';

// Enhanced product data with more details
const products = [
  {
    id: 1,
    name: "Hydrating Facial Serum",
    price: 45.99,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    featured: true,
    description: "Deep hydration serum with hyaluronic acid for plump, glowing skin",
    ingredients: ["Hyaluronic Acid", "Vitamin B5", "Ceramides"],
    stock: 42,
    discount: 10,
    tags: ["bestseller", "new"]
  },
  {
    id: 2,
    name: "Volumizing Mascara",
    price: 28.50,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.5,
    featured: true,
    description: "Lengthens and volumizes lashes without clumping",
    ingredients: ["Beeswax", "Panthenol", "Vitamin E"],
    stock: 67,
    discount: 0,
    tags: ["waterproof"]
  },
  {
    id: 3,
    name: "Vitamin C Face Cream",
    price: 62.00,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    featured: true,
    description: "Brightening cream with 20% Vitamin C for radiant skin",
    ingredients: ["Vitamin C", "Ferulic Acid", "Vitamin E"],
    stock: 23,
    discount: 15,
    tags: ["bestseller", "limited"]
  },
  {
    id: 4,
    name: "Matte Lipstick Set",
    price: 38.75,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
    featured: true,
    description: "Set of 6 long-lasting matte lipsticks in trending shades",
    ingredients: ["Jojoba Oil", "Vitamin E", "Shea Butter"],
    stock: 89,
    discount: 0,
    tags: ["set", "new"]
  },
  {
    id: 5,
    name: "Anti-Aging Night Serum",
    price: 85.25,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    featured: false,
    description: "Retinol-based serum for overnight skin renewal",
    ingredients: ["Retinol", "Niacinamide", "Peptides"],
    stock: 15,
    discount: 20,
    tags: ["premium", "bestseller"]
  },
  {
    id: 6,
    name: "Natural Bristle Brush Set",
    price: 52.00,
    category: "tools",
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.6,
    featured: false,
    description: "Professional brush set with cruelty-free natural bristles",
    ingredients: ["Natural Bristles", "Beech Wood"],
    stock: 34,
    discount: 5,
    tags: ["eco-friendly"]
  },
  {
    id: 7,
    name: "Organic Hair Mask",
    price: 32.99,
    category: "haircare",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
    featured: false,
    description: "Deep conditioning treatment for damaged hair",
    ingredients: ["Argan Oil", "Coconut Oil", "Keratin"],
    stock: 56,
    discount: 0,
    tags: ["organic", "vegan"]
  },
  {
    id: 8,
    name: "Luxury Nail Polish Collection",
    price: 65.50,
    category: "nailcare",
    image: "https://images.unsplash.com/photo-1607779097040-527a893d2b28?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    featured: true,
    description: "12-piece gel nail polish collection with base and top coat",
    ingredients: ["Toluene Free", "Formaldehyde Free", "Dibutyl Phthalate Free"],
    stock: 27,
    discount: 12,
    tags: ["luxury", "set"]
  },
];

// Enhanced services with time slots
const services = [
  { id: 1, name: "Facial Treatment", duration: 60, price: 85, popular: true, category: "skincare" },
  { id: 2, name: "Full Body Massage", duration: 90, price: 120, popular: false, category: "wellness" },
  { id: 3, name: "Manicure & Pedicure", duration: 75, price: 65, popular: true, category: "nailcare" },
  { id: 4, name: "Hair Styling", duration: 45, price: 55, popular: false, category: "haircare" },
  { id: 5, name: "Makeup Application", duration: 60, price: 75, popular: true, category: "makeup" },
  { id: 6, name: "Eyebrow Shaping", duration: 30, price: 35, popular: false, category: "brows" },
];

const testimonials = [
  { id: 1, name: "Sarah Johnson", text: "The facial treatment was amazing! My skin has never looked better. Highly recommend this place!", rating: 5, avatar: "https://randomuser.me/api/portraits/women/32.jpg" },
  { id: 2, name: "Michael Chen", text: "Professional staff and excellent service. The products are high quality and worth every penny.", rating: 5, avatar: "https://randomuser.me/api/portraits/men/54.jpg" },
  { id: 3, name: "Jessica Williams", text: "I've been coming here for years. Always leave feeling refreshed and beautiful. Love the ambiance!", rating: 4, avatar: "https://randomuser.me/api/portraits/women/67.jpg" },
  { id: 4, name: "David Miller", text: "Best beauty shop in town! The staff are knowledgeable and the results are always fantastic.", rating: 5, avatar: "https://randomuser.me/api/portraits/men/36.jpg" },
];

// Staff members for booking
const staff = [
  { id: 1, name: "Emma Wilson", role: "Senior Esthetician", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: 2, name: "Sophia Lee", role: "Makeup Artist", avatar: "https://randomuser.me/api/portraits/women/68.jpg" },
  { id: 3, name: "James Rodriguez", role: "Massage Therapist", avatar: "https://randomuser.me/api/portraits/men/22.jpg" },
  { id: 4, name: "Olivia Parker", role: "Hair Stylist", avatar: "https://randomuser.me/api/portraits/women/26.jpg" },
];

function App() {
  // User state
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });
  
  // Shopping state
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [favorites, setFavorites] = useState([1, 3]);
  const [notification, setNotification] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Booking state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    service: null,
    date: '',
    time: '',
    staff: null,
    notes: ''
  });
  
  // Admin state
  const [isAdminView, setIsAdminView] = useState(false);
  const [adminStats, setAdminStats] = useState({
    totalRevenue: 5420,
    newCustomers: 124,
    appointments: 67,
    productsSold: 289
  });

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      if (activeCategory !== "all" && product.category !== activeCategory) return false;
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        case 'name': return a.name.localeCompare(b.name);
        default: return a.featured === b.featured ? 0 : a.featured ? -1 : 1;
      }
    });

  // Calculate cart total with potential discount
  const cartTotal = cart.reduce((total, item) => {
    const discount = item.discount || 0;
    const price = item.price * (1 - discount / 100);
    return total + price;
  }, 0);

  // Add to cart with quantity
  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
    
    setNotification(`${product.name} added to cart!`);
    setTimeout(() => setNotification(null), 3000);
  };

  // Update cart item quantity
  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    setNotification("Item removed from cart");
    setTimeout(() => setNotification(null), 2000);
  };

  // Toggle favorite
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
      setNotification("Removed from favorites");
    } else {
      setFavorites([...favorites, id]);
      setNotification("Added to favorites!");
    }
    setTimeout(() => setNotification(null), 2000);
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login
    setUser({
      name: "Alexandra Smith",
      email: loginForm.email,
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      isAdmin: loginForm.email.includes('admin')
    });
    setIsLoginModalOpen(false);
    setNotification("Welcome back!");
    setLoginForm({ email: '', password: '' });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle registration
  const handleRegister = (e) => {
    e.preventDefault();
    // Simulate registration
    setUser({
      name: registerForm.name,
      email: registerForm.email,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(registerForm.name)}&background=random`
    });
    setIsLoginModalOpen(false);
    setNotification("Account created successfully!");
    setRegisterForm({ name: '', email: '', password: '' });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle booking
  const handleBooking = (service) => {
    setBookingData({ ...bookingData, service });
    setIsBookingModalOpen(true);
  };

  // Submit booking
  const submitBooking = () => {
    if (!bookingData.date || !bookingData.time || !bookingData.service) {
      setNotification("Please fill in all required fields");
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    
    setNotification(`Appointment booked for ${bookingData.service.name} on ${bookingData.date} at ${bookingData.time}`);
    setIsBookingModalOpen(false);
    setBookingData({ service: null, date: '', time: '', staff: null, notes: '' });
    setTimeout(() => setNotification(null), 4000);
  };

  // Generate time slots for booking
  const timeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = 9 + Math.floor(i / 2);
    const minute = i % 2 === 0 ? '00' : '30';
    return `${hour}:${minute}`;
  });

  // Testimonial carousel auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Quick view product details
  const openProductDetails = (product) => {
    setSelectedProduct(product);
  };

  // Checkout function
  const handleCheckout = () => {
    if (cart.length === 0) {
      setNotification("Your cart is empty");
      setTimeout(() => setNotification(null), 2000);
      return;
    }
    
    setNotification(`Order placed successfully! Total: $${cartTotal.toFixed(2)}`);
    setCart([]);
    setIsCartOpen(false);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 bg-pink-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in">
          {notification}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Bloom Beauty</h1>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Icon for Mobile */}
              <button className="md:hidden" onClick={() => setSearchQuery('')}>
                <Search className="h-6 w-6 text-gray-700" />
              </button>

              {/* User Account */}
              <button 
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-pink-50 transition-colors duration-300"
                onClick={() => user ? setUser(null) : setIsLoginModalOpen(true)}
              >
                {user ? (
                  <>
                    <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
                    <span className="hidden md:inline text-gray-700">{user.name.split(' ')[0]}</span>
                  </>
                ) : (
                  <User className="h-6 w-6 text-gray-700" />
                )}
              </button>

              {/* Favorites */}
              <button className="relative p-2">
                <Heart className="h-6 w-6 text-gray-700" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {favorites.length}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button 
                className="relative p-2"
                onClick={() => setIsCartOpen(!isCartOpen)}
              >
                <ShoppingBag className="h-6 w-6 text-gray-700" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cart.length}
                  </span>
                )}
              </button>

              {/* Admin Toggle (hidden for regular users) */}
              {user?.isAdmin && (
                <button 
                  className="hidden md:flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition-colors duration-300"
                  onClick={() => setIsAdminView(!isAdminView)}
                >
                  <Settings className="h-4 w-4" />
                  <span>{isAdminView ? 'Shop View' : 'Admin View'}</span>
                </button>
              )}

              <button 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {searchQuery !== null && (
            <div className="md:hidden mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 animate-slide-down">
              <div className="flex flex-col space-y-4">
                {['Home', 'Products', 'Services', 'About', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    className="text-gray-700 hover:text-pink-600 font-medium py-2 border-b border-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="relative w-screen max-w-md">
              <div className="h-full flex flex-col bg-white shadow-xl">
                <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                  <div className="flex items-start justify-between">
                    <h2 className="text-lg font-medium text-gray-900">Shopping Cart</h2>
                    <button 
                      className="ml-3 h-7 w-7 text-gray-400 hover:text-gray-500"
                      onClick={() => setIsCartOpen(false)}
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="mt-8 text-center">
                      <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-4 text-gray-500">Your cart is empty</p>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <div className="flow-root">
                        <ul className="-my-6 divide-y divide-gray-200">
                          {cart.map((item) => (
                            <li key={item.id} className="py-6 flex">
                              <div className="flex-shrink-0 w-24 h-24 overflow-hidden rounded-md border border-gray-200">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover object-center"
                                />
                              </div>

                              <div className="ml-4 flex-1 flex flex-col">
                                <div>
                                  <div className="flex justify-between text-base font-medium text-gray-900">
                                    <h3>{item.name}</h3>
                                    <p className="ml-4">
                                      ${((item.price * (1 - (item.discount || 0) / 100)) * item.quantity).toFixed(2)}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex-1 flex items-end justify-between text-sm">
                                  <div className="flex items-center space-x-2">
                                    <button 
                                      className="text-gray-500 hover:text-gray-700"
                                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                    >
                                      −
                                    </button>
                                    <span className="text-gray-700">{item.quantity}</span>
                                    <button 
                                      className="text-gray-500 hover:text-gray-700"
                                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                    >
                                      +
                                    </button>
                                  </div>

                                  <button
                                    type="button"
                                    className="font-medium text-pink-600 hover:text-pink-500"
                                    onClick={() => removeFromCart(item.id)}
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                    <div className="flex justify-between text-base font-medium text-gray-900">
                      <p>Subtotal</p>
                      <p>${cartTotal.toFixed(2)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                    <div className="mt-6">
                      <button
                        onClick={handleCheckout}
                        className="w-full bg-pink-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                      >
                        Checkout
                      </button>
                    </div>
                    <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                      <p>
                        or{' '}
                        <button
                          type="button"
                          className="text-pink-600 font-medium hover:text-pink-500"
                          onClick={() => setIsCartOpen(false)}
                        >
                          Continue Shopping<span aria-hidden="true"> &rarr;</span>
                        </button>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* Admin Dashboard */}
        {isAdminView && user?.isAdmin ? (
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">Welcome, {user.name}</span>
                <button 
                  className="bg-pink-600 text-white px-4 py-2 rounded-full hover:bg-pink-700 transition-colors duration-300"
                  onClick={() => setIsAdminView(false)}
                >
                  Back to Shop
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {Object.entries(adminStats).map(([key, value]) => (
                <div key={key} className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                      <p className="text-2xl font-bold text-gray-800 mt-2">{value}</p>
                    </div>
                    <div className="h-12 w-12 bg-pink-100 rounded-full flex items-center justify-center">
                      {key === 'totalRevenue' && <DollarSign className="h-6 w-6 text-pink-600" />}
                      {key === 'newCustomers' && <Users className="h-6 w-6 text-pink-600" />}
                      {key === 'appointments' && <Calendar className="h-6 w-6 text-pink-600" />}
                      {key === 'productsSold' && <Package className="h-6 w-6 text-pink-600" />}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-green-500 text-sm">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span>+12% from last month</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders & Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 text-gray-600">Order ID</th>
                        <th className="text-left py-3 text-gray-600">Customer</th>
                        <th className="text-left py-3 text-gray-600">Amount</th>
                        <th className="text-left py-3 text-gray-600">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3].map((i) => (
                        <tr key={i} className="border-b hover:bg-gray-50">
                          <td className="py-3">#ORD00{i}</td>
                          <td className="py-3">Customer {i}</td>
                          <td className="py-3">${(120 + i * 45).toFixed(2)}</td>
                          <td className="py-3">
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                              Completed
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
                <div className="space-y-4">
                  <button className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition-colors duration-300">
                    Add New Product
                  </button>
                  <button className="w-full border-2 border-pink-600 text-pink-600 py-3 rounded-lg hover:bg-pink-50 transition-colors duration-300">
                    View Appointments
                  </button>
                  <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                    Generate Reports
                  </button>
                  <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                    Manage Staff
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <section className="py-12 md:py-20 px-4 bg-gradient-to-r from-pink-100 to-purple-100">
              <div className="container mx-auto">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="md:w-1/2 mb-10 md:mb-0">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 animate-fade-in">
                      Discover Your <span className="text-pink-600">Natural Beauty</span>
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                      Experience premium beauty products and services tailored to enhance your natural glow. 
                      Our expert team is dedicated to helping you look and feel your best.
                    </p>
                    <div className="flex space-x-4">
                      <button 
                        className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
                        onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
                      >
                        Shop Now <ChevronRight className="inline ml-2 h-5 w-5" />
                      </button>
                      <button 
                        className="border-2 border-pink-600 text-pink-600 hover:bg-pink-50 px-6 py-3 rounded-full font-medium transition-all duration-300"
                        onClick={() => setIsBookingModalOpen(true)}
                      >
                        Book Appointment
                      </button>
                    </div>
                  </div>
                  <div className="md:w-1/2 relative">
                    <div className="relative">
                      <div className="w-full h-96 md:h-112 bg-gradient-to-r from-pink-300 to-purple-300 rounded-3xl shadow-2xl transform rotate-3"></div>
                      <div className="absolute top-0 left-0 w-full h-96 md:h-112 bg-gradient-to-r from-pink-200 to-purple-200 rounded-3xl shadow-xl -rotate-3"></div>
                      <div className="absolute top-0 left-0 w-full h-96 md:h-112 bg-cover bg-center rounded-3xl" 
                        style={{backgroundImage: 'url("https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80")'}}>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Features */}
            <section className="py-12 px-4 bg-white">
              <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="h-16 w-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Truck className="h-8 w-8 text-pink-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Free Shipping</h3>
                    <p className="text-gray-600 text-sm">On orders over $50</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RefreshCw className="h-8 w-8 text-pink-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">30-Day Returns</h3>
                    <p className="text-gray-600 text-sm">Easy return policy</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-8 w-8 text-pink-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Secure Payment</h3>
                    <p className="text-gray-600 text-sm">100% secure transactions</p>
                  </div>
                  <div className="text-center">
                    <div className="h-16 w-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-pink-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Quality Guarantee</h3>
                    <p className="text-gray-600 text-sm">Premium quality products</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Products Section */}
            <section className="py-12 px-4" id="products">
              <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Featured Products</h2>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <select 
                        className="appearance-none bg-white border border-gray-300 rounded-full px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-pink-500"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                      >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Rating</option>
                        <option value="name">Name A-Z</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                    <button className="flex items-center space-x-2 bg-pink-600 text-white px-4 py-2 rounded-full hover:bg-pink-700 transition-colors duration-300">
                      <Filter className="h-4 w-4" />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-8 p-4 bg-pink-50 rounded-2xl">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Price Range</span>
                    <span className="font-bold text-pink-600">${priceRange[0]} - ${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                  {['all', 'skincare', 'makeup', 'haircare', 'nailcare', 'tools'].map((category) => (
                    <button
                      key={category}
                      className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-pink-100'}`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                      {category !== 'all' && (
                        <span className="ml-1 text-xs opacity-75">
                          ({products.filter(p => p.category === category).length})
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {filteredProducts.map((product) => (
                    <div 
                      key={product.id} 
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group cursor-pointer"
                      onClick={() => openProductDetails(product)}
                    >
                      <div className="relative overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <button 
                          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-300 z-10"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                        >
                          <Heart 
                            className={`h-5 w-5 ${favorites.includes(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-600'}`} 
                          />
                        </button>
                        {product.discount > 0 && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            -{product.discount}%
                          </div>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Eye className="h-5 w-5 mx-auto" />
                          <p className="text-sm text-center mt-1">Quick View</p>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                          <div className="text-right">
                            {product.discount > 0 ? (
                              <>
                                <span className="font-bold text-pink-600">${(product.price * (1 - product.discount / 100)).toFixed(2)}</span>
                                <span className="ml-2 text-sm text-gray-500 line-through">${product.price.toFixed(2)}</span>
                              </>
                            ) : (
                              <span className="font-bold text-pink-600">${product.price.toFixed(2)}</span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                              />
                            ))}
                            <span className="ml-2 text-sm text-gray-600">{product.rating}</span>
                          </div>
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                            {product.stock} in stock
                          </span>
                        </div>
                        <button 
                          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-3 rounded-lg transition-all duration-300 flex items-center justify-center group"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                          }}
                        >
                          <ShoppingBag className="h-5 w-5 mr-2" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Services Section */}
            <section className="py-16 px-4 bg-gradient-to-b from-white to-pink-50" id="services">
              <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Our Beauty Services</h2>
                <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                  Indulge in our premium beauty services performed by certified professionals using top-quality products.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map((service) => (
                    <div 
                      key={service.id} 
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-xl text-gray-800">{service.name}</h3>
                        {service.popular && (
                          <span className="bg-pink-100 text-pink-600 text-xs font-bold px-3 py-1 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-gray-600 mb-4">
                        <Clock className="h-5 w-5 mr-2" />
                        <span>{service.duration} min</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-pink-600">${service.price}</span>
                        <button 
                          className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300"
                          onClick={() => handleBooking(service)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 px-4 bg-white">
              <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Clients Say</h2>
                <div className="relative max-w-4xl mx-auto">
                  <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-pink-50 to-purple-50 p-8 md:p-12">
                    <div className="flex flex-col md:flex-row items-center">
                      <div className="md:w-1/3 mb-8 md:mb-0">
                        <img 
                          src={testimonials[testimonialIndex].avatar} 
                          alt={testimonials[testimonialIndex].name} 
                          className="w-32 h-32 rounded-full object-cover mx-auto shadow-lg"
                        />
                      </div>
                      <div className="md:w-2/3 md:pl-12">
                        <div className="flex mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-6 w-6 ${i < testimonials[testimonialIndex].rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <p className="text-xl italic text-gray-700 mb-6">"{testimonials[testimonialIndex].text}"</p>
                        <p className="font-bold text-gray-800">{testimonials[testimonialIndex].name}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center mt-8 space-x-4">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        className={`h-3 w-3 rounded-full ${index === testimonialIndex ? 'bg-pink-600' : 'bg-gray-300'}`}
                        onClick={() => setTestimonialIndex(index)}
                      />
                    ))}
                  </div>
                  <button 
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white"
                    onClick={() => setTestimonialIndex(testimonialIndex === 0 ? testimonials.length - 1 : testimonialIndex - 1)}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button 
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-lg hover:bg-white"
                    onClick={() => setTestimonialIndex(testimonialIndex === testimonials.length - 1 ? 0 : testimonialIndex + 1)}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </section>

            {/* Newsletter */}
            <section className="py-16 px-4 bg-gradient-to-r from-pink-600 to-purple-600">
              <div className="container mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Stay Beautifully Updated</h2>
                <p className="text-pink-100 mb-8">Subscribe to our newsletter for exclusive offers, beauty tips, and new product launches.</p>
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="flex-grow px-6 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                  <button className="bg-white text-pink-600 hover:bg-pink-50 font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105">
                    Subscribe
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="h-10 w-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">B</span>
                </div>
                <h2 className="text-2xl font-bold">Bloom Beauty</h2>
              </div>
              <p className="text-gray-400 mb-6">Helping you discover and enhance your natural beauty with premium products and services.</p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 hover:bg-pink-600 p-2 rounded-full transition-colors duration-300">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-pink-600 p-2 rounded-full transition-colors duration-300">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-pink-600 p-2 rounded-full transition-colors duration-300">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {['Home', 'Products', 'Services', 'About Us', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Categories</h3>
              <ul className="space-y-3">
                {['Skincare', 'Makeup', 'Haircare', 'Nailcare', 'Tools & Brushes'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-300">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-400">
                  <MapPin className="h-5 w-5 mr-3 text-pink-500" />
                  123 Beauty Street, City, State 12345
                </li>
                <li className="flex items-center text-gray-400">
                  <Phone className="h-5 w-5 mr-3 text-pink-500" />
                  (555) 123-4567
                </li>
                <li className="flex items-center text-gray-400">
                  <Mail className="h-5 w-5 mr-3 text-pink-500" />
                  info@bloombeauty.com
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Bloom Beauty. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Summary (floating) */}
      {cart.length > 0 && !isCartOpen && (
        <div 
          className="fixed bottom-6 right-6 bg-white rounded-2xl shadow-2xl p-4 animate-fade-in-up z-30 cursor-pointer hover:shadow-3xl transition-shadow duration-300"
          onClick={() => setIsCartOpen(true)}
        >
          <div className="flex items-center space-x-3">
            <ShoppingBag className="h-6 w-6 text-pink-600" />
            <div>
              <p className="font-bold text-gray-800">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</p>
              <p className="text-sm text-gray-600">Total: ${cartTotal.toFixed(2)}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-pink-600" />
          </div>
        </div>
      )}

      {/* Login/Register Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setIsLoginModalOpen(false)}></div>
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
              <button 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                onClick={() => setIsLoginModalOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Welcome to Bloom Beauty</h2>
              
              {/* Login Form */}
              <form onSubmit={handleLogin} className="mb-8">
                <h3 className="font-medium text-gray-700 mb-4">Login to your account</h3>
                <div className="space-y-4">
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-pink-600 text-white py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors duration-300"
                  >
                    Sign In
                  </button>
                </div>
                <div className="text-center mt-4">
                  <p className="text-gray-600 text-sm">
                    Demo login: admin@bloombeauty.com (for admin access) or any email
                  </p>
                </div>
              </form>
              
              {/* Register Form */}
              <form onSubmit={handleRegister}>
                <h3 className="font-medium text-gray-700 mb-4">New customer? Create an account</h3>
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={registerForm.name}
                      onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full border-2 border-pink-600 text-pink-600 py-3 rounded-lg font-medium hover:bg-pink-50 transition-colors duration-300"
                  >
                    Create Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setIsBookingModalOpen(false)}></div>
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8">
              <button 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                onClick={() => setIsBookingModalOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Book an Appointment</h2>
              
              {bookingData.service ? (
                <div className="space-y-6">
                  <div className="bg-pink-50 p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{bookingData.service.name}</h3>
                        <p className="text-gray-600">{bookingData.service.duration} min • ${bookingData.service.price}</p>
                      </div>
                      <button 
                        className="text-pink-600 hover:text-pink-700"
                        onClick={() => setBookingData({...bookingData, service: null})}
                      >
                        Change
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">Select Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      value={bookingData.date}
                      onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">Select Time</label>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          className={`py-3 rounded-lg ${bookingData.time === time ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                          onClick={() => setBookingData({...bookingData, time})}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">Select Specialist (Optional)</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {staff.map((person) => (
                        <button
                          key={person.id}
                          className={`p-4 rounded-xl flex flex-col items-center ${bookingData.staff?.id === person.id ? 'bg-pink-50 border-2 border-pink-500' : 'bg-gray-50 hover:bg-gray-100'}`}
                          onClick={() => setBookingData({...bookingData, staff: person})}
                        >
                          <img src={person.avatar} alt={person.name} className="h-12 w-12 rounded-full mb-2" />
                          <span className="font-medium text-gray-800">{person.name}</span>
                          <span className="text-sm text-gray-600">{person.role}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">Additional Notes (Optional)</label>
                    <textarea
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      rows="3"
                      placeholder="Any specific requirements or concerns..."
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                    />
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      className="flex-1 bg-pink-600 text-white py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors duration-300"
                      onClick={submitBooking}
                    >
                      Confirm Booking
                    </button>
                    <button
                      className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-300"
                      onClick={() => setIsBookingModalOpen(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-gray-600 mb-6">Select a service to book an appointment</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        className="p-6 border-2 border-gray-200 rounded-xl hover:border-pink-500 hover:bg-pink-50 transition-all duration-300 text-left"
                        onClick={() => setBookingData({...bookingData, service})}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-bold text-gray-800">{service.name}</h3>
                          {service.popular && (
                            <span className="bg-pink-100 text-pink-600 text-xs font-bold px-3 py-1 rounded-full">
                              Popular
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-gray-600 mb-4">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{service.duration} min</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-pink-600">${service.price}</span>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-xl max-w-4xl w-full p-8">
              <button 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                onClick={() => setSelectedProduct(null)}
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="w-full h-96 object-cover rounded-2xl"
                  />
                  <div className="flex space-x-2 mt-4">
                    {selectedProduct.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedProduct.name}</h2>
                  
                  <div className="flex items-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-5 w-5 ${i < Math.floor(selectedProduct.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                    <span className="ml-2 text-gray-600">{selectedProduct.rating} rating</span>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{selectedProduct.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-700 mb-2">Key Ingredients:</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.ingredients.map((ingredient) => (
                        <span key={ingredient} className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-sm">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      {selectedProduct.discount > 0 ? (
                        <>
                          <span className="text-3xl font-bold text-pink-600">${(selectedProduct.price * (1 - selectedProduct.discount / 100)).toFixed(2)}</span>
                          <span className="ml-3 text-xl text-gray-500 line-through">${selectedProduct.price.toFixed(2)}</span>
                          <span className="ml-3 bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold">
                            Save {selectedProduct.discount}%
                          </span>
                        </>
                      ) : (
                        <span className="text-3xl font-bold text-pink-600">${selectedProduct.price.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="text-gray-600">
                      <span className="text-sm">Stock:</span> {selectedProduct.stock} units
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button 
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
                      onClick={() => {
                        addToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                    >
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Add to Cart
                    </button>
                    <button 
                      className="w-12 h-12 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-pink-500 hover:bg-pink-50 transition-colors duration-300"
                      onClick={() => toggleFavorite(selectedProduct.id)}
                    >
                      <Heart 
                        className={`h-6 w-6 ${favorites.includes(selectedProduct.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-600'}`} 
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;