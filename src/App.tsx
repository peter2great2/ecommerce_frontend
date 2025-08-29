import "./App.css";
import Login from "./pages/Login";
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/homepage" element={<Homepage />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
