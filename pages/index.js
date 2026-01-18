import Header from "../components/Header";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="container">
      <Header />
      <About />
      <Skills />
      <Experience />
      <Footer />
    </div>
  );
}
