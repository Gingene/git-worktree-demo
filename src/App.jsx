import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Features from "./components/Features";
import UseCases from "./components/UseCases";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import faqData from "./data/faqData";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <UseCases />
        <Pricing />
        <FAQ data={faqData} />
        <CallToAction />
      </main>
      <Footer />
      <CallToAction />
      <CookieConsent />
    </div>
  );
}

export default App;
