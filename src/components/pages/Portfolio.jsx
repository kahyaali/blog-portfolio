import React, { useState } from 'react';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import SearchBar from '../common/SearchBar';
import { useSearch } from '../../hooks/useSearch';


// 🔥 KODA GÖMÜLÜ PROJELER 
const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: "Teknik Servis Takip Sistemi",
    description: "Tamir için gelen cihazların kaydını tutan ve müşterilere bildirim gönderen sistem",
    category: "Web Uygulaması",
    technologies: ["ASP.NET Core", "Entity Framework", "SQL Server", "Bootstrap", "jQuery", "SignalR", "UnitOfWork"],
    image: "",
    githubLink: "https://github.com/kahyaali",
    demoLink: "https://..."
  },
  {
    id: 2,
    title: "Site Yönetim Paneli",
    description: "Site yönetim paneli, içerik yönetimi ve kullanıcı yönetimi özellikleri",
    category: "Web Uygulaması",
    technologies: ["ASP.NET Core", "Entity Framework", "SQL Server", "Bootstrap", "jQuery", "SignalR", "UnitOfWork"],
    image: "",
    githubLink: "https://github.com/kahyaali",
    demoLink: "https://..."
  },
  {
    id: 3,
    title: "E-Ticaret Uygulaması",
    description: "Modern mini e-ticaret sitesi",
    category: "Web Uygulaması",
    technologies: ["React", "Tailwind CSS", "Vite"],
    image: "",
    githubLink: "https://github.com/kahyaali",
    demoLink: "https://..."
  }
];


const Portfolio = () => {

   const [storedProjects] = useLocalStorage('projects', []);
  
  // LocalStorage'daki projeler + Default projeler
  const mergedProjects = [...DEFAULT_PROJECTS];
  
  // LocalStorage'daki projeleri ekle (eğer aynı ID yoksa)
  storedProjects.forEach(project => {
    if (!mergedProjects.some(p => p.id === project.id)) {
      mergedProjects.push(project);
    }
  });
  
  const [projects] = useState(mergedProjects);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const { searchTerm, setSearchTerm, filteredItems } = useSearch(projects, ['title', 'description', 'technologies', 'category']);

  const categories = ['all', ...new Set(projects.map(p => p.category).filter(Boolean))];

  const displayProjects = filteredItems.filter(p => selectedCategory === 'all' || p.category === selectedCategory);

  // Teknoloji ikonu belirleme
  const getTechIcon = (tech) => {
    const lowerTech = tech.toLowerCase();
    if (lowerTech.includes('react')) return '⚛️';
    if (lowerTech.includes('angular')) return '🅰️';
    if (lowerTech.includes('vue')) return '💚';
    if (lowerTech.includes('asp')) return '🔷';
    if (lowerTech.includes('sql')) return '🗄️';
    if (lowerTech.includes('bootstrap')) return '🎨';
    if (lowerTech.includes('tailwind')) return '🎨';
    if (lowerTech.includes('jquery')) return '💰';
    if (lowerTech.includes('signalr')) return '📡';
    return '📦';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-r from-[var(--accent)] to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <FiFolder className="text-3xl" />
          <h1 className="text-3xl font-bold">Projelerim</h1>
        </div>
        <p className="text-white/80">Geliştirdiğim projeler ve çalışmalarım</p>
      </div>

      {/* 🔥 ARAMA VE KATEGORİLER - YAN YANA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Proje Ara */}
        <div className="bg-[var(--bg)] rounded-xl shadow-md p-4 border border-[var(--border)]">
          <h3 className="font-semibold text-[var(--text-h)] mb-3">Proje Ara</h3>
          <SearchBar 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            placeholder="Proje adı, teknoloji veya kategori ara..."
          />
        </div>
        
        {/* Kategoriler */}
        <div className="bg-[var(--bg)] rounded-xl shadow-md p-4 border border-[var(--border)]">
          <h3 className="font-semibold text-[var(--text-h)] mb-3">Kategoriler</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-lg transition ${
                  selectedCategory === cat 
                    ? 'bg-[var(--accent)] text-white font-medium' 
                    : 'bg-[var(--accent-bg)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{cat === 'all' ? 'Tümü' : cat}</span>
                  <span className="text-xs opacity-70">
                    ({projects.filter(p => cat === 'all' || p.category === cat).length})
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PROJELER */}
      <div>
        {displayProjects.length === 0 ? (
          <div className="bg-[var(--bg)] rounded-xl shadow-md p-12 text-center border border-[var(--border)]">
            <FiFolder className="text-4xl text-[var(--text)] mx-auto mb-3 opacity-50" />
            <p className="text-[var(--text)]">Aradığınız kriterde proje bulunamadı.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="mt-4 text-[var(--accent)] hover:underline"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProjects.map(project => (
              <div key={project.id} className="bg-[var(--bg)] rounded-xl shadow-md overflow-hidden hover:shadow-lg transition border border-[var(--border)] group">
                {project.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  {/* BAŞLIK VE KATEGORİ */}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-[var(--text-h)]">{project.title}</h3>
                    <span className="text-xs bg-[var(--accent-bg)] text-[var(--accent)] px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* AÇIKLAMA */}
                  <p className="text-[var(--text)] text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* ÇİZGİ 1 */}
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-dashed border-[var(--border)]"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-[var(--bg)] px-2 text-xs text-[var(--text)] opacity-50">
                        📦 Kullanılan Teknolojiler
                      </span>
                    </div>
                  </div>
                  
                  {/* TEKNOLOJİLER */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies?.map((tech, i) => (
                        <span 
                          key={i} 
                          className="inline-flex items-center gap-1.5 text-xs bg-[var(--accent-bg)] text-[var(--accent)] px-2.5 py-1 rounded-full font-medium"
                          title={tech}
                        >
                          <span className="text-sm">{getTechIcon(tech)}</span>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* ÇİZGİ 2 */}
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-dashed border-[var(--border)]"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-[var(--bg)] px-2 text-xs text-[var(--text)] opacity-50">
                        🔗 Proje Bağlantıları
                      </span>
                    </div>
                  </div>
                  
                  {/* BUTONLAR */}
                  <div className="flex space-x-4">
                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent)] transition"
                      >
                        <FiGithub size={18} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.demoLink && (
                      <a 
                        href={project.demoLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent)] transition"
                      >
                        <FiExternalLink size={18} />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;