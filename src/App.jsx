import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { BookList } from "./components/BookList";
import "./App.css";

function App() {
  return (
    <>
      <section className="bg-surface-container-lowest">
        <Navbar />
        <Hero />
        <BookList />
        <Footer />
      </section>
    </>
  );
}

export default App;
