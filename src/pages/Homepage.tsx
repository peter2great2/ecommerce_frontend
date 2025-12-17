import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroCarousel from "../components/HeroCarousel";
import CategoryGrid from "../components/CategoryGrid";
import ProductGrid from "../components/ProductGrid";
import FeaturesSection from "../components/FeaturesSection";
// import sample2 from "../assets/sample2.jpg";
import axios from "axios";

interface Product {
  id: string | number;
  _id?: string;
  name: string;
  price: number;
  image: string;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  freeShipping?: boolean;
}

const Homepage: React.FC = () => {
  // Sample product data - in a real app, this would come from an API
  const [product, setProduct] = React.useState<Product[]>([]);
  const fetchProducts = async () => {
    try {
      await axios
        .get("http://localhost:3000/api/products/all")
        .then((response) => {
          setProduct(response.data.products);
          console.log(response.data.products[0]);
        });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  React.useEffect(() => {
    fetchProducts();
  }, []);

  const featuredProducts = React.useMemo(
    () => [
      {
        id: product[0]?._id || product[0]?.id || 1,
        name: product[0]?.name,
        price: product[0]?.price,
        originalPrice: 1299.99,
        rating: 5,
        reviews: 2847,
        image: product[0]?.image,
        badge: "Best Seller",
        freeShipping: true,
      },
      {
        id: product[1]?._id || product[1]?.id || 2,
        name: product[1]?.name,
        price: product[1]?.price,
        originalPrice: 399.99,
        rating: 4.7,
        reviews: 1523,
        image: product[1]?.image,
        freeShipping: true,
      },
      {
        id: product[2]?._id || product[2]?.id || 3,
        name: product[2]?.name,
        price: product[2]?.price,
        originalPrice: 999.99,
        rating: 4.6,
        reviews: 892,
        image: product[2]?.image,
        badge: "Deal of the Day",
        freeShipping: true,
      },
      {
        id: product[3]?._id || product[3]?.id || 4,
        name: product[3]?.name,
        price: 1099.99,
        originalPrice: 1199.99,
        rating: 4.9,
        reviews: 3421,
        image: product[3]?.image,
        freeShipping: true,
      },
      {
        id: product[4]?._id || product[4]?.id || 5,
        name: product[4]?.name,
        price: 89.99,
        originalPrice: 109.99,
        rating: 4.5,
        reviews: 5678,
        image: product[4]?.image,
        freeShipping: true,
      },
      {
        id: product[5]?._id || product[5]?.id || 6,
        name: product[5]?.name,
        price: 299.99,
        originalPrice: 379.99,
        rating: 4.8,
        reviews: 2156,
        image: product[5]?.image,
        badge: "Staff Pick",
        freeShipping: true,
      },
      {
        id: product[6]?._id || product[6]?.id || 7,
        name: product[6]?.name,
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.6,
        reviews: 8934,
        image: product[6]?.image,
        freeShipping: true,
      },
      {
        id: product[7]?._id || product[7]?.id || 8,
        name: product[7]?.name,
        price: 649.99,
        originalPrice: 749.99,
        rating: 4.7,
        reviews: 1834,
        image: product[7]?.image,
        badge: "New Arrival",
        freeShipping: true,
      },
    ],
    [product]
  );

  const dealProducts = React.useMemo(
    () => [
      {
        id: product[8]?._id || product[8]?.id || 9,
        name: product[8]?.name,
        price: product[8]?.price,
        originalPrice: 179.99,
        rating: 4.4,
        reviews: 3267,
        image: product[8]?.image,
        badge: "Limited Time",
        freeShipping: true,
      },
      {
        id: product[9]?._id || product[9]?.id || 10,
        name: product[9]?.name,
        price: product[9]?.price,
        originalPrice: 2499.99,
        rating: 4.9,
        reviews: 567,
        image: product[9]?.image,
        freeShipping: true,
      },
      {
        id: product[10]?._id || product[10]?.id || 11,
        name: product[10]?.name,
        price: product[10]?.price,
        originalPrice: 69.99,
        rating: 4.3,
        reviews: 12456,
        image: product[10]?.image,
        badge: "Classic",
        freeShipping: true,
      },
      {
        id: product[11]?._id || product[11]?.id || 12,
        name: product[11]?.name,
        price: product[11]?.price,
        originalPrice: 59.99,
        rating: 4.5,
        reviews: 2834,
        image: product[11]?.image,
        freeShipping: true,
      },
    ],
    [product]
  );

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
