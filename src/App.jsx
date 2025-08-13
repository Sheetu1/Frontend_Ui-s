import AboutSectio from "./components/AboutSectio"
import FooterSection from "./components/FooterSection"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <AboutSectio/>
      <FooterSection/>
    </div>
  )
}

export default App