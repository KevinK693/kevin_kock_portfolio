const Header = () => {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-10 py-5 border-b border-white/20 bg-transparent">
        
        <span className="text-white font-bold text-lg">Kévin Kock</span>
  
        <nav className="flex gap-8">
          <a href="#home" className="text-white/70 text-sm hover:text-white transition-colors">Home</a>
          <a href="#projects" className="text-white/70 text-sm hover:text-white transition-colors">Projets</a>
          <a href="#skills" className="text-white/70 text-sm hover:text-white transition-colors">Stack technique</a>
          <a href="#contact" className="text-white/70 text-sm hover:text-white transition-colors">Contact</a>
        </nav>
  
      </header>
    )
  }
  
  export default Header