import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Clients from "./components/Clients";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HowItWorks from "./components/HowItWorks";
import Diagnostic from "./components/Diagnostic";
import SeoContent from "./components/SeoContent";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Diagnostic />
      <About />
      <Services />
      <SeoContent />
      <WhyUs />
      <HowItWorks />
      <Clients />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;