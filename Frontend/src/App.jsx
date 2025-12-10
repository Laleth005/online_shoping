import { useState, useEffect } from 'react';
import './App.css';

// Hero Background Images
const heroBackgroundImages = [
  'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1920&h=800&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1920&h=800&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1920&h=800&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1920&h=800&fit=crop&auto=format',
];

// Carousel Products Data
const carouselProducts = [
  {
    id: 1,
    category: 'Featured',
    name: 'Smart Watch Ultra',
    description: 'Advanced health tracking with crystal-clear AMOLED display. Track your fitness goals with precision and style.',
    price: '₹41,499',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop&auto=format'
  },
  {
    id: 2,
    category: 'Premium Audio',
    name: 'Wireless Headphones Pro',
    description: 'Immersive sound with active noise cancellation. Experience studio-quality audio anywhere you go.',
    price: '₹28,999',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&auto=format'
  },
  {
    id: 3,
    category: 'Gaming',
    name: 'Gaming Console X',
    description: 'Next-gen gaming with 4K graphics and lightning-fast loading. Immerse yourself in stunning worlds.',
    price: '₹49,799',
    image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800&h=800&fit=crop&auto=format'
  },
  {
    id: 4,
    category: 'Photography',
    name: 'Digital Camera Pro',
    description: 'Professional-grade photography with 50MP sensor. Capture moments in breathtaking detail.',
    price: '₹1,07,999',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=800&fit=crop&auto=format'
  },
];

// Product Data
const productsData = {
  mobiles: [
    { 
      id: 1, 
      name: 'Galaxy X Pro', 
      price: '₹1,07,999', 
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: 'Flagship smartphone with 6.8" Dynamic AMOLED display, 200MP camera, and 5000mAh battery',
      colorVariants: {
        'Phantom Black': 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop&auto=format',
        'Phantom Silver': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&auto=format',
        'Burgundy Red': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format',
        'Cloud Blue': 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.8
    },
    { 
      id: 2, 
      name: 'iPhone 15 Ultra', 
      price: '₹1,24,499', 
      image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&h=500&fit=crop&auto=format', 
      badge: 'Premium',
      description: 'Premium iOS experience with A17 Bionic chip, ProMotion display, and advanced camera system',
      colorVariants: {
        'Titanium Blue': 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&h=500&fit=crop&auto=format',
        'Titanium Black': 'https://images.unsplash.com/photo-1592286927505-208e9f1a0d6f?w=500&h=500&fit=crop&auto=format',
        'Natural Titanium': 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=500&h=500&fit=crop&auto=format',
        'White Titanium': 'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.9
    },
    { 
      id: 3, 
      name: 'Pixel 8 Elite', 
      price: '₹74,699', 
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: 'Pure Android with Google Tensor G3 chip, exceptional AI photography, and 5-year updates',
      colorVariants: {
        'Obsidian': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format',
        'Porcelain': 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&h=500&fit=crop&auto=format',
        'Bay Blue': 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop&auto=format',
        'Mint Green': 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 4, 
      name: 'OnePlus Quantum', 
      price: '₹66,399', 
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: 'Flagship killer with Snapdragon 8 Gen 3, 120Hz AMOLED, and ultra-fast 100W charging',
      colorVariants: {
        'Glacial Green': 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop&auto=format',
        'Volcanic Black': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&auto=format',
        'Arctic Silver': 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.6
    },
    { 
      id: 13, 
      name: 'Xiaomi 14 Pro', 
      price: '₹79,999', 
      image: 'https://images.unsplash.com/photo-1592286927505-208e9f1a0d6f?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: 'Leica-tuned camera system, Snapdragon 8 Gen 3, and 120W HyperCharge technology',
      colorVariants: {
        'Titanium Black': 'https://images.unsplash.com/photo-1592286927505-208e9f1a0d6f?w=500&h=500&fit=crop&auto=format',
        'Titanium Blue': 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&h=500&fit=crop&auto=format',
        'Ceramic White': 'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 14, 
      name: 'Vivo X100 Pro', 
      price: '₹89,999', 
      image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: 'ZEISS optics, MediaTek Dimensity 9300, exceptional low-light photography performance',
      colorVariants: {
        'Asteroid Black': 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop&auto=format',
        'Sunset Orange': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format',
        'Celestial Blue': 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.5
    },
    { 
      id: 15, 
      name: 'Oppo Find X7 Ultra', 
      price: '₹94,999', 
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: 'Hasselblad partnership, periscope zoom, and stunning 6.82" AMOLED curved display',
      colorVariants: {
        'Space Black': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop&auto=format',
        'Ocean Blue': 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&h=500&fit=crop&auto=format',
        'Desert Silver': 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.6
    },
    { 
      id: 16, 
      name: 'Realme GT 5 Pro', 
      price: '₹54,999', 
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: 'Performance beast with Snapdragon 8 Gen 3, 144Hz display, and 240W fast charging',
      colorVariants: {
        'Mars Orange': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop&auto=format',
        'Stealth Black': 'https://images.unsplash.com/photo-1592286927505-208e9f1a0d6f?w=500&h=500&fit=crop&auto=format',
        'Polar White': 'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.4
    },
  ],
  laptops: [
    { 
      id: 5, 
      name: 'MacBook Air M3', 
      price: '₹1,57,699', 
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop&auto=format', 
      badge: 'Premium',
      description: 'Ultra-thin laptop with M3 chip, 18-hour battery life, and stunning Liquid Retina display',
      colorVariants: {
        'Midnight': 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop&auto=format',
        'Starlight': 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop&auto=format',
        'Space Gray': 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=500&fit=crop&auto=format',
        'Silver': 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.9
    },
    { 
      id: 6, 
      name: 'Dell XPS 15', 
      price: '₹1,90,899', 
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: 'Premium Windows laptop with 13th Gen Intel, 4K OLED display, and professional-grade performance',
      colorVariants: {
        'Platinum Silver': 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop&auto=format',
        'Graphite': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format',
        'Sky Blue': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 7, 
      name: 'ThinkPad X1 Carbon', 
      price: '₹1,41,099', 
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop&auto=format', 
      badge: 'Business',
      description: 'Business ultrabook with military-grade durability, Intel vPro, and legendary keyboard',
      colorVariants: {
        'Deep Black': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop&auto=format',
        'Thunder Black': 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop&auto=format',
        'Arctic White': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.8
    },
    { 
      id: 8, 
      name: 'Surface Laptop 5', 
      price: '₹1,24,499', 
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: 'Elegant Windows laptop with touchscreen, 12th Gen Intel, and all-day battery life',
      colorVariants: {
        'Sage': 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop&auto=format',
        'Platinum': 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop&auto=format',
        'Matte Black': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format',
        'Sandstone': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.6
    },
    { 
      id: 17, 
      name: 'HP Spectre x360', 
      price: '₹1,65,999', 
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format', 
      badge: 'Premium',
      description: '2-in-1 convertible with OLED display, 13th Gen Intel Core i7, and gem-cut design',
      colorVariants: {
        'Nightfall Black': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format',
        'Nocturne Blue': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format',
        'Poseidon Blue': 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 18, 
      name: 'ASUS ROG Zephyrus G14', 
      price: '₹1,79,999', 
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: 'Gaming powerhouse with AMD Ryzen 9, RTX 4070, 14" QHD+ 165Hz display',
      colorVariants: {
        'Eclipse Gray': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format',
        'Moonlight White': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.8
    },
    { 
      id: 19, 
      name: 'Lenovo Yoga 9i', 
      price: '₹1,49,999', 
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: 'Premium 2-in-1 with rotating soundbar, 4K OLED touchscreen, and active pen support',
      colorVariants: {
        'Shadow Black': 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop&auto=format',
        'Oatmeal': 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop&auto=format',
        'Storm Grey': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.6
    },
    { 
      id: 20, 
      name: 'Acer Swift X', 
      price: '₹89,999', 
      image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: 'Creator laptop with RTX 4050, AMD Ryzen 7, perfect for content creation on budget',
      colorVariants: {
        'Safari Gold': 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop&auto=format',
        'Steel Gray': 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop&auto=format',
        'Steam Blue': 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.5
    },
  ],
  tablets: [
    { 
      id: 9, 
      name: 'iPad Pro 12.9"', 
      price: '₹99,599', 
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop&auto=format', 
      badge: 'Premium',
      description: 'Pro-level tablet with M2 chip, stunning Liquid Retina XDR display, and Apple Pencil support',
      colorVariants: {
        'Space Gray': 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop&auto=format',
        'Silver': 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.9
    },
    { 
      id: 10, 
      name: 'Galaxy Tab S9 Ultra', 
      price: '₹91,299', 
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: 'Ultra-large 14.6" AMOLED display, Snapdragon 8 Gen 2, S Pen included for creativity',
      colorVariants: {
        'Graphite': 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop&auto=format',
        'Beige': 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format',
        'Lime Green': 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.8
    },
    { 
      id: 11, 
      name: 'Surface Pro 9', 
      price: '₹82,999', 
      image: 'https://images.unsplash.com/photo-1617464668538-87ef9664ecb6?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: '2-in-1 tablet with 12th Gen Intel, detachable keyboard, perfect for work and play',
      colorVariants: {
        'Platinum': 'https://images.unsplash.com/photo-1617464668538-87ef9664ecb6?w=500&h=500&fit=crop&auto=format',
        'Graphite': 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop&auto=format',
        'Sapphire': 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop&auto=format',
        'Forest': 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 12, 
      name: 'Pixel Tablet', 
      price: '₹41,449', 
      image: 'https://images.unsplash.com/photo-1564583138697-34f7b7488f94?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: 'Smart display tablet with Tensor G2, speaker dock included, and seamless Google integration',
      colorVariants: {
        'Porcelain': 'https://images.unsplash.com/photo-1564583138697-34f7b7488f94?w=500&h=500&fit=crop&auto=format',
        'Hazel': 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop&auto=format',
        'Rose': 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.5
    },
    { 
      id: 21, 
      name: 'iPad Air 11"', 
      price: '₹74,999', 
      image: 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format', 
      badge: 'New',
      description: 'Versatile tablet with M2 chip, perfect balance of performance and portability',
      colorVariants: {
        'Space Gray': 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop&auto=format',
        'Starlight': 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format',
        'Purple': 'https://images.unsplash.com/photo-1564583138697-34f7b7488f94?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.7
    },
    { 
      id: 22, 
      name: 'OnePlus Pad', 
      price: '₹37,999', 
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop&auto=format', 
      badge: 'Hot Deal',
      description: '11.6" 144Hz display, MediaTek Dimensity 9000, premium metal unibody design',
      colorVariants: {
        'Halo Green': 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&h=500&fit=crop&auto=format',
        'Gravity Gray': 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.4
    },
    { 
      id: 23, 
      name: 'Lenovo Tab P12', 
      price: '₹45,999', 
      image: 'https://images.unsplash.com/photo-1617464668538-87ef9664ecb6?w=500&h=500&fit=crop&auto=format', 
      badge: 'Bestseller',
      description: '12.7" 3K display, Dimensity 7050, quad JBL speakers for immersive entertainment',
      colorVariants: {
        'Storm Grey': 'https://images.unsplash.com/photo-1617464668538-87ef9664ecb6?w=500&h=500&fit=crop&auto=format',
        'Oat': 'https://images.unsplash.com/photo-1585790050230-5dd28404f32d?w=500&h=500&fit=crop&auto=format'
      },
      rating: 4.3
    },
  ],
};

// Login Page Component
function LoginPage({ onBack, onSignupClick, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      // Simulate login
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', formData.email);
      alert('Login successful!');
      onLoginSuccess();
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <button className="auth-back-button" onClick={onBack}>
          ← Back to Home
        </button>
        
        <div className="auth-card">
          <div className="auth-logo">
            <div className="tech-logo-circle">
              <div className="tech-logo-inner"></div>
            </div>
          </div>
          
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account</p>
          
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" className="auth-submit-btn">
              Sign In
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <div className="social-login">
            <button className="social-btn google-btn">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button className="social-btn facebook-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <p className="auth-footer">
            Don't have an account? 
            <button className="auth-link" onClick={onSignupClick}>Sign Up</button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Signup Page Component
function SignupPage({ onBack, onLoginClick, onSignupSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      // Simulate signup
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userName', formData.name);
      alert('Account created successfully!');
      onSignupSuccess();
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <button className="auth-back-button" onClick={onBack}>
          ← Back to Home
        </button>
        
        <div className="auth-card">
          <div className="auth-logo">
            <div className="tech-logo-circle">
              <div className="tech-logo-inner"></div>
            </div>
          </div>
          
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join Dark Technologies today</p>
          
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                className={`form-input ${errors.mobile ? 'error' : ''}`}
                placeholder="Enter 10-digit mobile number"
                value={formData.mobile}
                onChange={(e) => handleInputChange('mobile', e.target.value)}
              />
              {errors.mobile && <span className="error-message">{errors.mobile}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Create a password (min 6 characters)"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <label className="checkbox-label terms-label">
              <input type="checkbox" required />
              <span>I agree to the Terms & Conditions and Privacy Policy</span>
            </label>

            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <div className="social-login">
            <button className="social-btn google-btn">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign up with Google
            </button>
            <button className="social-btn facebook-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Sign up with Facebook
            </button>
          </div>

          <p className="auth-footer">
            Already have an account? 
            <button className="auth-link" onClick={onLoginClick}>Sign In</button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Profile Page Component
function ProfilePage({ onBack, darkMode }) {
  const [profileData, setProfileData] = useState({
    name: 'Guest User',
    email: 'guest@darktechnologies.com',
    mobile: '+91 98765 43210',
    address: '123, Tech Street, Silicon Valley, Bangalore - 560001',
    dob: '1990-01-15',
    productsPurchased: 24,
    profilePhoto: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...profileData });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({ ...profileData });
  };

  const handleSave = () => {
    setProfileData({ ...editData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({ ...profileData });
  };

  const handleInputChange = (field, value) => {
    setEditData({ ...editData, [field]: value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditData({ ...editData, profilePhoto: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-page-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>
        <h1 className="profile-page-title">My Profile</h1>
      </div>

      <div className="profile-page-container">
        <div className="profile-card-main">
          <div className="profile-photo-section">
            <div className="profile-photo-wrapper">
              {editData.profilePhoto ? (
                <img src={editData.profilePhoto} alt="Profile" className="profile-photo" />
              ) : (
                <div className="profile-photo-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="60" height="60">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              )}
              {isEditing && (
                <label className="photo-upload-btn">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <rect x="2" y="6" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="2"/>
                    <path d="M9 6L10 3h4l1 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                </label>
              )}
            </div>
            <div className="profile-stats">
              <div className="stat-item">
                <div className="stat-value">{profileData.productsPurchased}</div>
                <div className="stat-label">Products Purchased</div>
              </div>
            </div>
          </div>

          <div className="profile-details-section">
            <div className="profile-details-header">
              <h2>Personal Information</h2>
              {!isEditing ? (
                <button className="edit-button" onClick={handleEdit}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Edit
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="save-button" onClick={handleSave}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Save
                  </button>
                  <button className="cancel-button" onClick={handleCancel}>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="profile-details-grid">
              <div className="detail-item">
                <label className="detail-label">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="detail-input"
                    value={editData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                ) : (
                  <div className="detail-value">{profileData.name}</div>
                )}
              </div>

              <div className="detail-item">
                <label className="detail-label">Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    className="detail-input"
                    value={editData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                ) : (
                  <div className="detail-value">{profileData.email}</div>
                )}
              </div>

              <div className="detail-item">
                <label className="detail-label">Mobile Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="detail-input"
                    value={editData.mobile}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                  />
                ) : (
                  <div className="detail-value">{profileData.mobile}</div>
                )}
              </div>

              <div className="detail-item">
                <label className="detail-label">Date of Birth</label>
                {isEditing ? (
                  <input
                    type="date"
                    className="detail-input"
                    value={editData.dob}
                    onChange={(e) => handleInputChange('dob', e.target.value)}
                  />
                ) : (
                  <div className="detail-value">{new Date(profileData.dob).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                )}
              </div>

              <div className="detail-item detail-item-full">
                <label className="detail-label">Address</label>
                {isEditing ? (
                  <textarea
                    className="detail-input detail-textarea"
                    value={editData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    rows="3"
                  />
                ) : (
                  <div className="detail-value">{profileData.address}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Navbar Component
function Navbar({ darkMode, toggleDarkMode, onSearch, onProfileNavigate, isLoggedIn, onLoginClick, onSignupClick }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveItem(sectionId);
    setShowMobileMenu(false);
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <nav className="navbar">
      <div className="navbar-glow"></div>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <div className="tech-logo">
            <div className="tech-logo-circle">
              <div className="tech-logo-inner"></div>
            </div>
            <div className="logo-content">
              <span className="logo-text">Dark Technologies</span>
              <span className="logo-tagline">Defying Ordinary Tech</span>
            </div>
          </div>
        </a>
        
        <div className="navbar-search">
          <svg className="search-icon-left" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search for products…"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        
        <ul className="navbar-menu">
          <div className="magic-indicator"></div>
          <li className={`menu-item ${activeItem === 'home' ? 'active' : ''}`} onClick={() => scrollToSection('home')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Home</span>
          </li>
          <li className={`menu-item ${activeItem === 'mobiles' ? 'active' : ''}`} onClick={() => scrollToSection('mobiles')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Mobiles</span>
          </li>
          <li className={`menu-item ${activeItem === 'laptops' ? 'active' : ''}`} onClick={() => scrollToSection('laptops')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M2 17h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M8 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Laptops</span>
          </li>
          <li className={`menu-item ${activeItem === 'tablets' ? 'active' : ''}`} onClick={() => scrollToSection('tablets')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
              <line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <span>Tablets</span>
          </li>
        </ul>

        <div className="navbar-actions">
          <button 
            className={`mobile-menu-toggle ${showMobileMenu ? 'active' : ''}`} 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <button className="theme-toggle" onClick={toggleDarkMode} aria-label="Toggle theme">
            {darkMode ? (
              <svg className="theme-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" fill="currentColor"/>
                <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m17.07-6.93l-4.24 4.24M11.17 16.83l-4.24 4.24M6.93 6.93l4.24 4.24m4.24-.24l4.24-4.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg className="theme-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/>
              </svg>
            )}
          </button>

          <div className="profile-wrapper">
            <button className="profile-button" onClick={handleProfileClick} aria-label="Profile menu">
              <svg className="profile-avatar" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="profile-status"></span>
            </button>
            {showProfileMenu && (
              <div className="profile-menu">
                <div className="profile-header">
                  <div className="profile-avatar-large">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="30" height="30">
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                      <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="profile-info">
                    <div className="profile-name">Guest User</div>
                    <div className="profile-email">guest@antigravity.com</div>
                  </div>
                </div>
                <div className="profile-divider"></div>
                <button className="profile-menu-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2"/>
                    <path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  My Orders
                </button>
                <button className="profile-menu-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Wishlist
                </button>
                <button className="profile-menu-item" onClick={() => { onProfileNavigate(); setShowProfileMenu(false); }}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  View Profile
                </button>
                <button className="profile-menu-item">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Settings
                </button>
                <div className="profile-divider"></div>
                <button className="profile-menu-item logout">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showMobileMenu && (
        <div className="mobile-nav-menu">
          <div className="navbar-search">
            <svg className="search-icon-left" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
              <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search for products…"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <ul className="navbar-menu">
            <li className="menu-item" onClick={() => scrollToSection('home')}>
              <span>Home</span>
            </li>
            <li className="menu-item" onClick={() => scrollToSection('mobiles')}>
              <span>Mobiles</span>
            </li>
            <li className="menu-item" onClick={() => scrollToSection('laptops')}>
              <span>Laptops</span>
            </li>
            <li className="menu-item" onClick={() => scrollToSection('tablets')}>
              <span>Tablets</span>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

// Carousel Component
function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselProducts.length) % carouselProducts.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleBuyNow = (productName) => {
    alert(`You clicked Buy Now for ${productName}`);
  };

  return (
    <section className="carousel-section">
      <div className="carousel-container">
        <div className="carousel-header">
          <h2 className="carousel-title">Featured Electronics</h2>
          <p className="carousel-subtitle">Discover our handpicked collection of premium gadgets</p>
        </div>
        
        <div className="carousel-wrapper">
          <div 
            className="carousel-track" 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {carouselProducts.map((product) => (
              <div key={product.id} className="carousel-slide">
                <div className="carousel-content">
                  <span className="carousel-category">{product.category}</span>
                  <h3 className="carousel-product-title">{product.name}</h3>
                  <p className="carousel-description">{product.description}</p>
                  <p className="carousel-price">{product.price}</p>
                  <button 
                    className="carousel-button"
                    onClick={() => handleBuyNow(product.name)}
                  >
                    Buy Now
                  </button>
                </div>
                <div className="carousel-image-wrapper">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="carousel-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div style="width: 100%; height: 400px; background: linear-gradient(135deg, rgba(230, 57, 70, 0.1) 0%, rgba(230, 57, 70, 0.05) 100%); border-radius: 20px; display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="100" height="100" style="color: var(--accent-red);"><rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" stroke-width="2"/><line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>';
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-arrow prev" onClick={prevSlide}>
            ←
          </button>
          <button className="carousel-arrow next" onClick={nextSlide}>
            →
          </button>

          <div className="carousel-nav">
            {carouselProducts.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Hero Section Component with Background Carousel
function HeroSection() {
  const [currentBgSlide, setCurrentBgSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBgSlide((prev) => (prev + 1) % heroBackgroundImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleShopNow = () => {
    const mobilesSection = document.getElementById('mobiles');
    if (mobilesSection) {
      mobilesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Carousel */}
      <div className="hero-background-carousel">
        <div 
          className="hero-bg-track" 
          style={{ transform: `translateX(-${currentBgSlide * 100}%)` }}
        >
          {heroBackgroundImages.map((image, index) => (
            <div key={index} className="hero-bg-slide">
              <img 
                src={image} 
                alt={`Background ${index + 1}`} 
                className="hero-bg-image"
                onError={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #1d1d1f 0%, #2d2d31 100%)';
                  e.target.src = '';
                }}
              />
            </div>
          ))}
        </div>
        <div className="hero-overlay"></div>
      </div>

      {/* Decorative Floating Shapes */}
      <div className="hero-decorative-shapes">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
      </div>

      {/* Hero Content */}
      <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Dark Technologies</h1>
            <p className="hero-subtitle">
            Explore next-gen mobiles, laptops, and tablets that defy expectations.
            Experience premium technology that elevates your digital lifestyle.
          </p>
          <button className="hero-button" onClick={handleShopNow}>
            Shop Now
          </button>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="hero-carousel-indicators">
        {heroBackgroundImages.map((_, index) => (
          <button
            key={index}
            className={`hero-indicator ${currentBgSlide === index ? 'active' : ''}`}
            onClick={() => setCurrentBgSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

// Product Card Component
function ProductCard({ product }) {
  const colors = product.colorVariants ? Object.keys(product.colorVariants) : [];
  const [selectedColor, setSelectedColor] = useState('');
  const [currentImage, setCurrentImage] = useState(product.image);

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    setCurrentImage(product.colorVariants[color]);
  };

  const handleBuyNow = () => {
    const colorText = selectedColor ? selectedColor : 'No color selected';
    alert(`Buy Now: ${product.name} - ${product.price}\nSelected Color: ${colorText}`);
  };

  const handleAddToCart = () => {
    const colorText = selectedColor ? selectedColor : 'No color selected';
    alert(`Added to cart: ${product.name}\nSelected Color: ${colorText}`);
  };

  return (
    <div className="product-card">
      {product.badge && (
        <span className="product-badge">{product.badge}</span>
      )}
      <div className="product-image-wrapper">
        <img 
          key={currentImage}
          src={currentImage} 
          alt={product.name} 
          className="product-image"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            const wrapper = e.target.parentElement;
            if (!wrapper.querySelector('.image-fallback')) {
              const fallback = document.createElement('div');
              fallback.className = 'image-fallback';
              fallback.innerHTML = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="80" height="80" style="color: var(--accent-red);"><rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" stroke-width="2"/><line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
              wrapper.appendChild(fallback);
            }
          }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        <div className="product-details">
          {colors.length > 0 && (
            <div className="product-colors">
              <span className="detail-label">Colors:</span>
              <div className="color-options">
                {colors.map((color) => (
                  <label key={color} className="color-radio">
                    <input
                      type="radio"
                      name={`color-${product.id}`}
                      checked={selectedColor === color}
                      onChange={() => handleColorSelect(color)}
                    />
                    <span className="color-radio-custom">
                      <span className="radio-dot"></span>
                    </span>
                    <span className="color-name">{color}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {product.rating && (
            <div className="product-rating">
              <span className="stars">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </span>
              <span className="rating-value">{product.rating}</span>
            </div>
          )}
        </div>
        <p className="product-price">{product.price}</p>
        <div className="product-actions">
          <button className="buy-button" onClick={handleBuyNow}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <path d="M16 11V7a4 4 0 10-8 0v4M5 9h14l1 12H4L5 9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Buy Now
          </button>
          <button className="add-to-cart-button" onClick={handleAddToCart}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
              <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Product Section Component
function ProductSection({ id, title, subtitle, products, searchQuery }) {
  const [showAll, setShowAll] = useState(false);
  const initialDisplayCount = 4;

  // Filter products based on search query
  const filteredProducts = searchQuery
    ? products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  // Don't render section if no products match search
  if (searchQuery && filteredProducts.length === 0) {
    return null;
  }

  // Determine which products to display
  const displayedProducts = showAll || searchQuery 
    ? filteredProducts 
    : filteredProducts.slice(0, initialDisplayCount);

  const hasMore = filteredProducts.length > initialDisplayCount;

  return (
    <section id={id} className="product-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {searchQuery ? (
            <p className="section-subtitle search-results">Found {filteredProducts.length} result(s) for "{searchQuery}"</p>
          ) : (
            <p className="section-subtitle">{subtitle}</p>
          )}
        </div>
        <div className="products-grid">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {!searchQuery && hasMore && (
          <div className="show-more-container">
            <button 
              className="show-more-button" 
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path d="M18 15l-6-6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              ) : (
                <>
                  <span>Show More ({filteredProducts.length - initialDisplayCount} more)</span>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-wave"></div>
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-column footer-about">
            <div className="footer-logo">
              <div className="footer-tech-logo">
                <div className="footer-tech-circle">
                  <div className="footer-tech-inner"></div>
                </div>
              </div>
              <div className="footer-logo-text">Dark Technologies</div>
            </div>
            <p className="footer-description">
              Defying ordinary tech with premium mobiles, laptops, and tablets. 
              Experience the future of technology today.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="18" cy="6" r="1" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#mobiles">Mobiles</a></li>
              <li><a href="#laptops">Laptops</a></li>
              <li><a href="#tablets">Tablets</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Customer Service</h3>
            <ul className="footer-links">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Newsletter</h3>
            <p className="footer-newsletter-text">
              Subscribe to get special offers and updates.
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
              />
              <button className="newsletter-button">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                  <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="footer-contact">
              <div className="contact-item">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>+91 1800-123-4567</span>
              </div>
              <div className="contact-item">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>support@antigravity.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Dark Technologies. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="#">Terms of Service</a>
            <span className="separator">•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleProfileNavigate = () => {
    if (isLoggedIn) {
      setCurrentPage('profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignupSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginClick = () => {
    setCurrentPage('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignupClick = () => {
    setCurrentPage('signup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div className="app">
      {currentPage === 'login' ? (
        <LoginPage 
          onBack={handleBackToHome} 
          onSignupClick={handleSignupClick}
          onLoginSuccess={handleLoginSuccess}
        />
      ) : currentPage === 'signup' ? (
        <SignupPage 
          onBack={handleBackToHome}
          onLoginClick={handleLoginClick}
          onSignupSuccess={handleSignupSuccess}
        />
      ) : currentPage === 'profile' ? (
        <ProfilePage onBack={handleBackToHome} darkMode={darkMode} />
      ) : (
        <>
          <Navbar 
            darkMode={darkMode} 
            toggleDarkMode={toggleDarkMode} 
            onSearch={handleSearch} 
            onProfileNavigate={handleProfileNavigate}
            isLoggedIn={isLoggedIn}
            onLoginClick={handleLoginClick}
            onSignupClick={handleSignupClick}
          />
          {!searchQuery && <HeroSection />}
          {!searchQuery && <Carousel />}
      <ProductSection 
        id="mobiles"
        title="Mobiles"
        subtitle="Latest flagship and budget smartphones"
        products={productsData.mobiles}
        searchQuery={searchQuery}
      />
      <ProductSection 
        id="laptops"
        title="Laptops"
        subtitle="Powerful machines for work and creativity"
        products={productsData.laptops}
        searchQuery={searchQuery}
      />
      <ProductSection 
        id="tablets"
        title="Tablets"
        subtitle="Portable devices for entertainment and productivity"
        products={productsData.tablets}
        searchQuery={searchQuery}
      />
      <Footer />
        </>
      )}
    </div>
  );
}

export default App;
