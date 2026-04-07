import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Ministries from './pages/Ministries';
import Events from './pages/Events';
import Contact from './pages/Contact';
import OneMissionGiver from './pages/OneMissionGiver';

function NotFound() {
  return (
    <main className="pt-16 lg:pt-20 min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-[#1a4548] mb-4">404</h1>
        <p className="text-gray-600 text-lg mb-6">This page is not available yet.</p>
        <a href="/" className="inline-flex items-center gap-2 bg-[#1a4548] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#0f2b2d] transition-colors">
          Back to Home
        </a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/PROTO_OMG">
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/*" element={<About />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/ministries/*" element={<Ministries />} />
            <Route path="/events" element={<Events />} />
            <Route path="/news" element={<NotFound />} />
            <Route path="/one-mission-giver" element={<OneMissionGiver />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
