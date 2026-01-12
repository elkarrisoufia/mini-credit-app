import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DetteForm from "./components/DetteForm";
import DettesList from "./components/DettesList";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<DetteForm />} />
        <Route path="/dettes" element={<DettesList />} />
      </Routes>
    </>
  );
}

export default App;
