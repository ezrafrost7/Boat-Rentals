import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BoatDetail from './pages/BoatDetail';
import Confirmation from './pages/Confirmation';
import About from './pages/About';

export default function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <div className="app">
          <Navbar />
          <main className="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/boat/:id" element={<BoatDetail />} />
              <Route path="/confirm" element={<Confirmation />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BookingProvider>
    </BrowserRouter>
  );
}
