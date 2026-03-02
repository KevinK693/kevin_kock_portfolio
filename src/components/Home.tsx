import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiTypescript, SiJavascript } from 'react-icons/si'


const Home = () => {
    return (
      <section id="home" className="relative h-screen w-full overflow-hidden">
  
        {/* Contenu */}
        <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-24">
          
          <h1 className="text-white text-6xl md:text-8xl font-bold mb-6">
            Kévin Kock
          </h1>
  
          <p className="text-white/70 text-base max-w-md leading-relaxed">
          Développeur full-stack junior qui aime faire et tenter de nouvelles choses. Chaque projet est une nouvelle occasion d'apprendre, d'explorer et de créer quelque chose qui me ressemble.
          </p>
  
        </div>
         {/* Footer techs */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex gap-8 px-10 pb-18 justify-center">
        <div className="flex items-center gap-2 text-white/70">
          <FaReact size={20} />
          <span className="text-sm">React</span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <SiJavascript size={20} />
          <span className="text-sm">JavaScript</span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <SiTypescript size={20} />
          <span className="text-sm">TypeScript</span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <FaNodeJs size={20} />
          <span className="text-sm">Node.js</span>
        </div>
      </div>
  
      </section>
    )
  }
  
  export default Home