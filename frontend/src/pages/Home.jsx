import Navbar from "../components/layout/Navbar"
import HeroSection from "../components/hero/HeroSection"
import SocialProof from "../components/sections/SocialProof"
import HowItWorks from "../components/sections/HowItWorks"
import Features from "../components/sections/Features"
import Testimonials from "../components/sections/Testimonials"
import Footer from "../components/layout/Footer"

function Home() {
    return (
        <div className="font-sans overflow-x-hidden">
            <Navbar />
            <HeroSection />
            <SocialProof />
            <HowItWorks />
            <Features />
            <Testimonials />
            <Footer />
        </div>
    )
}

export default Home;
