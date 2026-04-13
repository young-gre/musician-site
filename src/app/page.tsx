import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MusicPlayer from "@/components/MusicPlayer";
import Concerts from "@/components/Concerts";
import Gallery from "@/components/Gallery";
import Portfolio from "@/components/Portfolio";
import Lessons from "@/components/Lessons";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <MusicPlayer />
      <Concerts />
      <Gallery />
      <Portfolio />
      <Lessons />
      <About />
      <Footer />
    </>
  );
}
