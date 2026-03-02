import { useState } from "react";
import { FaGithub, FaPlay, FaTimes } from "react-icons/fa";
import truestory from "../assets/truestory.png";
import pixelblast from "../assets/pixelblast.png";
import morningnews from "../assets/morning-news.png";
import semmargan from "../assets/semmargan.png";

const projects = [
  {
    image: truestory,
    title: "True Story",
    description: "Une application mobile qui est jeu de création narratif et collaboratif. Le but du jeu est de créer une histoire où chaque joueur peut proposer la suite des scènes générées par l'IA. Chaque joueur va voter pour sa proposition préférée et l'IA prend le relais pour générer la scène suivante.",
    stack: ["JavaScript", "React Native", "Expo", "Node.js", "IA (Gemini)", "Vercel"],
    githubUrl: "https://github.com/KevinK693/true-story-backend/tree/main/backend",
    videoUrl: "https://www.youtube.com/embed/fWbUeYnWmrU",
  },
  {
    image: morningnews,
    imagePosition: "object-top",
    title: "Morning News",
    description: "Une application web qui va vous permettre d'afficher les news récentes du journal Tech Crunch. Vous pourrez également sauvegarder vos articles préférés et les retrouver en vous connectant à votre compte.",
    stack: ["JavaScript", "Next.js", "React", "Redux", "CSS Modules", "API REST"],
    githubUrl: "https://github.com/KevinK693/morningnews-backend",
    videoUrl: "https://www.youtube.com/embed/8zAvRoDHgXA",
  },
  {
    image: pixelblast,
    title: "Pixel Blast",
    description: "Une application mobile qui est un jeu de démineur inspiré du jeu Voltorbataille de Pokemon HeartGold. Le but du jeu est de révéler les cases d'une grille 4x5 sans tomber sur une bombe.",
    stack: ["TypeScript", "React Native", "Expo", "Node.js", "Render"],
    githubUrl: "https://github.com/KevinK693/pixelblast_backend",
    videoUrl : "https://www.youtube.com/embed/zH6y9U5z5Ro",
  },
  {
    image: semmargan,
    imagePosition: "object-top",
    title: "Semmargan",
    description: "Application web de jeu de réflexion où le joueur a 2 minutes pour trouver tous les anagrammes d'un mot aléatoire.",
    stack: ["TypeScript", "React", "Vite", "Vercel"],
    githubUrl: "https://github.com/KevinK693/semmargan",
    videoUrl : "https://www.youtube.com/embed/95-DC5S5WWY",
  },
];

const Projects = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="projects" className="relative z-10 min-h-screen flex flex-col justify-center px-10 md:px-24 py-24">

      {/* Titre */}
      <h2 className="text-white text-4xl font-bold mb-16">Projets</h2>

      {/* Grille de cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 hover:border-white/40 transition-all">

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className={`w-full h-48 object-contain ${project.imagePosition || ''}`}
            />

            {/* Contenu */}
            <div className="flex flex-col gap-4 p-5 flex-1">

              {/* Tags stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="text-xs text-white/70 border border-white/20 px-2 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Titre */}
              <h3 className="text-white font-bold text-lg">{project.title}</h3>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>

              {/* Boutons */}
              <div className="flex gap-4 mt-auto pt-4">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
                    <FaGithub size={18} />
                    GitHub
                  </a>
                )}
                {project.videoUrl && (
                  <button onClick={() => setActiveVideo(project.videoUrl!)} className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm cursor-pointer">
                    <FaPlay size={14} />
                    Démo
                  </button>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Modale vidéo */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={() => setActiveVideo(null)}>
          <div className="relative w-full max-w-3xl aspect-video px-4" onClick={(e) => e.stopPropagation()}>

            {/* Bouton fermer */}
            <button onClick={() => setActiveVideo(null)} className="absolute -top-10 right-4 text-white/70 hover:text-white cursor-pointer">
              <FaTimes size={24} />
            </button>

            {/* Vidéo YouTube */}
            <iframe
              src={activeVideo}
              className="w-full h-full rounded-xl"
              allowFullScreen
            />
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;