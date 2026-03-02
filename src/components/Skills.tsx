import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa'
import { RiVercelLine } from "react-icons/ri";
import { SiMiro, SiExpo } from "react-icons/si";
import { SiTypescript, SiJavascript, SiNextdotjs, SiExpress, SiRedux, SiMongodb, SiTailwindcss } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const techs = [
  { icon: <FaReact size={32} />, name: 'React' },
  { icon: <FaReact size={32} />, name: 'React Native' },
  { icon: <SiNextdotjs size={32} />, name: 'Next.js' },
  { icon: <SiJavascript size={32} />, name: 'JavaScript' },
  { icon: <SiTypescript size={32} />, name: 'TypeScript' },
  { icon: <SiRedux size={32} />, name: 'Redux' },
  { icon: <SiTailwindcss size={32} />, name: 'Tailwind' },
  { icon: <FaNodeJs size={32} />, name: 'Node.js' },
  { icon: <SiExpress size={32} />, name: 'Express' },
  { icon: <SiMongodb size={32} />, name: 'MongoDB' },
  { icon: <FaGitAlt size={32} />, name: 'Git' },
  { icon: <FaGithub size={32} />, name: 'GitHub' },
  { icon: <VscVscode size={32} />, name: 'VS Code' },
  { icon: <FaFigma size={32} />, name: 'Figma' },
  { icon: <RiVercelLine size={32} />, name: 'Vercel' },
  { icon: <SiMiro size={32} />, name: 'Miro' },
  { icon: <SiExpo size={32} />, name: 'Expo' },
]

const Skills = () => {
  return (
    <section id="skills" className="relative z-10 min-h-screen flex flex-col justify-center px-10 md:px-24 py-24">
      
      <h2 className="text-white text-4xl font-bold mb-16  drop-shadow ">Stack technique</h2>

      <div className="grid grid-cols-4 md:grid-cols-7 gap-10">
        {techs.map((tech) => (
          <div key={tech.name} className="flex flex-col items-center gap-3 text-white/70 hover:text-white transition-colors">
            {tech.icon}
            <span className="text-xs">{tech.name}</span>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Skills