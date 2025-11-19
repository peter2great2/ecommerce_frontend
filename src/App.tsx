import "./App.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Paid from "./pages/Paid";
import axios from "axios";
import CartPage from "./pages/CartPage";

function App() {
  const fetchData = async () => {
    await axios
      .get("http://localhost:3000/api/products/all")
      .then((users) => {
        console.log(users);
      })
      .catch((err) => console.log(err));
  };
  fetchData();
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment/callback" element={<Paid />} />
        <Route
          path="/electronics"
          element={
            <div className="p-8 text-center">
              Electronics Page - Coming Soon!
            </div>
          }
        />
        <Route
          path="/fashion"
          element={
            <div className="p-8 text-center">Fashion Page - Coming Soon!</div>
          }
        />
        <Route
          path="/home"
          element={
            <div className="p-8 text-center">
              Home & Kitchen Page - Coming Soon!
            </div>
          }
        />
        <Route
          path="/books"
          element={
            <div className="p-8 text-center">Books Page - Coming Soon!</div>
          }
        />
        <Route
          path="/sports"
          element={
            <div className="p-8 text-center">Sports Page - Coming Soon!</div>
          }
        />
        <Route
          path="/beauty"
          element={
            <div className="p-8 text-center">
              Beauty & Health Page - Coming Soon!
            </div>
          }
        />
        <Route
          path="/toys"
          element={
            <div className="p-8 text-center">
              Toys & Games Page - Coming Soon!
            </div>
          }
        />
        <Route
          path="/automotive"
          element={
            <div className="p-8 text-center">
              Automotive Page - Coming Soon!
            </div>
          }
        />
        <Route
          path="/wishlist"
          element={
            <div className="p-8 text-center">Wishlist - Coming Soon!</div>
          }
        />
        <Route
          path="/account"
          element={
            <div className="p-8 text-center">Account Page - Coming Soon!</div>
          }
        />
        <Route
          path="/orders"
          element={
            <div className="p-8 text-center">My Orders - Coming Soon!</div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
