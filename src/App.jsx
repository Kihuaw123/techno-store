import './App.css'
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './pages/Home';
import About from './pages/About';
import FooterComponent from './components/FooterComponent';
import Products from './pages/Products';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen justify-between bg-slate-900 text-white">
      <div>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </div>

      
      <FooterComponent />
    </div>
  );
}