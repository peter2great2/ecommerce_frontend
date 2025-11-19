import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroCarousel from "../components/HeroCarousel";
import CategoryGrid from "../components/CategoryGrid";
import ProductGrid from "../components/ProductGrid";
import FeaturesSection from "../components/FeaturesSection";
import sample2 from "../assets/sample2.jpg";

const Homepage: React.FC = () => {
  // Sample product data - in a real app, this would come from an API
  const featuredProducts = [
    {
      id: 1,
      name: "Apple iPhone 15 Pro Max 256GB - Natural Titanium",
      price: 1199.99,
      originalPrice: 1299.99,
      rating: 4.8,
      reviews: 2847,
      image: sample2,
      badge: "Best Seller",
      freeShipping: true,
    },
    {
      id: 2,
      name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
      price: 349.99,
      originalPrice: 399.99,
      rating: 4.7,
      reviews: 1523,
      image: sample2,
      freeShipping: true,
    },
    {
      id: 3,
      name: 'Samsung 55" 4K QLED Smart TV with HDR',
      price: 799.99,
      originalPrice: 999.99,
      rating: 4.6,
      reviews: 892,
      image: sample2,
      badge: "Deal of the Day",
      freeShipping: true,
    },
    {
      id: 4,
      name: 'MacBook Air 13" M2 Chip with 8-Core CPU and 8-Core GPU',
      price: 1099.99,
      originalPrice: 1199.99,
      rating: 4.9,
      reviews: 3421,
      image: sample2,
      freeShipping: true,
    },
    {
      id: 5,
      name: "Nike Air Force 1 '07 - White/Black",
      price: 89.99,
      originalPrice: 109.99,
      rating: 4.5,
      reviews: 5678,
      image: sample2,
      freeShipping: true,
    },
    {
      id: 6,
      name: "KitchenAid Stand Mixer 5-Qt Artisan Series",
      price: 299.99,
      originalPrice: 379.99,
      rating: 4.8,
      reviews: 2156,
      image: sample2,
      badge: "Staff Pick",
      freeShipping: true,
    },
    {
      id: 7,
      name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker 6 Qt",
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.6,
      reviews: 8934,
      image: sample2,
      freeShipping: true,
    },
    {
      id: 8,
      name: "Dyson V15 Detect Cordless Vacuum Cleaner",
      price: 649.99,
      originalPrice: 749.99,
      rating: 4.7,
      reviews: 1834,
      image: sample2,
      badge: "New Arrival",
      freeShipping: true,
    },
  ];

  const dealProducts = [
    {
      id: 9,
      name: "Adidas Ultraboost 22 Running Shoes",
      price: 119.99,
      originalPrice: 179.99,
      rating: 4.4,
      reviews: 3267,
      image: sample2,
      badge: "Limited Time",
      freeShipping: true,
    },
    {
      id: 10,
      name: "Canon EOS R6 Mark II Mirrorless Camera Body",
      price: 2299.99,
      originalPrice: 2499.99,
      rating: 4.9,
      reviews: 567,
      image: sample2,
      freeShipping: true,
    },
    {
      id: 11,
      name: "Levi's 501 Original Fit Jeans",
      price: 49.99,
      originalPrice: 69.99,
      rating: 4.3,
      reviews: 12456,
      image: sample2,
      badge: "Classic",
      freeShipping: true,
    },
    {
      id: 12,
      name: "Ninja Foodi Personal Blender with Travel Cup",
      price: 39.99,
      originalPrice: 59.99,
      rating: 4.5,
      reviews: 2834,
      image: sample2,
      freeShipping: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Hero Carousel */}
      <HeroCarousel />
      {/* Category Grid */}
      <CategoryGrid />

      {/* Featured Products */}
      <ProductGrid
        title="Featured Products"
        subtitle="Discover our handpicked selection of premium products"
        products={featuredProducts}
      />

      {/* Features Section */}
      <FeaturesSection />

      {/* Today's Deals */}
      <div className="bg-white">
        <ProductGrid
          title="Today's Deals"
          subtitle="Limited time offers you don't want to miss"
          products={dealProducts}
        />
      </div>

      <Footer />
    </div>
  );
};

export default Homepage;
