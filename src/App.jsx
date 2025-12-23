
import './App.css';
import Header from './components/Header';
import PromoBoxes from './components/PromoBoxes';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="container">
        <Header />
      </div>

      <main>
        <PromoBoxes />
        <MenuSection />
        <AboutSection />
        <BookingSection />
        <Testimonials />
      </main>

      <Footer />
    </>
  );
}

export default App;