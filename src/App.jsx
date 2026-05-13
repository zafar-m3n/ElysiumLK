import CosrxSuccessStory from "./components/CosrxSuccessStory";
import Header from "./components/Header";
import ContactUs from "./components/ContactUs";
import HeroSection from "./components/HeroSection";
import MissionVisionValues from "./components/MissionVisionValues";
import OurDivisions from "./components/OurDivisions";
import OurPartners from "./components/OurPartners";
import OurServices from "./components/OurServices";
import OurStory from "./components/OurStory";
import HealthSupplements from "./components/HealthSupplements";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-poppins scroll-smooth">
      <Header />
      <HeroSection />

      <div className="space-y-20">
        <MissionVisionValues />
        <OurStory />
        <OurServices />
        <HealthSupplements />
        <OurDivisions />
        <OurPartners />
        <CosrxSuccessStory />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
}

export default App;
