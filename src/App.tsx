import { OrderProvider } from './context/OrderContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { MenuSection } from './components/MenuSection';
import { BrunchSection } from './components/BrunchSection';
import { StorySection } from './components/StorySection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { VisitSection } from './components/VisitSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { MobileBar } from './components/MobileBar';
import { TrayDrawer } from './components/TrayDrawer';
import { Toast } from './components/Toast';

export default function App() {
  return (
    <OrderProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <MenuSection />
        <BrunchSection />
        <StorySection />
        <GallerySection />
        <ReviewsSection />
        <VisitSection />
        <FaqSection />
      </main>
      <Footer />
      <MobileBar />
      <TrayDrawer />
      <Toast />
    </OrderProvider>
  );
}
