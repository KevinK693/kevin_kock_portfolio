import Home from './components/Home';
import Header from './components/Header';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
       {/* Vidéo globale en fond */}
       <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-[1]"
      >
        <source src="/264883.mp4" type="video/mp4" />
      </video>
         {/* Overlay */}
         <div className="fixed inset-0 bg-black/30" />
      <Header />
      <Home />
      <Projects/>
      <Skills />
      <Contact />
    </div>
  );
}

export default App;