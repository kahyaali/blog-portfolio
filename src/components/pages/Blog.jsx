import React, { useState } from 'react';
import { FiCalendar, FiTag, FiArrowRight, FiBookOpen } from 'react-icons/fi';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import ReactMarkdown from 'react-markdown';
import SearchBar from '../common/SearchBar';
import { useSearch } from '../../hooks/useSearch';

// 🔥 KODA GÖMÜLÜ BLOG YAZILARI (Herkes görür)
const DEFAULT_BLOG_POSTS = [
  {
    id: 1,
    title: "React ile Modern Web Geliştirme",
    content: `# React ile Modern Web Geliştirme

React, kullanıcı arayüzleri oluşturmak için kullanılan popüler bir JavaScript kütüphanesidir. 
Component tabanlı yapısı sayesinde kod tekrarını önler ve bakımı kolay uygulamalar geliştirmenizi sağlar.

## Neden React?

- **Hızlı** - Sanal DOM sayesinde performanslı çalışır
- **Modüler** - Component tabanlı yapı
- **Geniş Ekosistem** - Çok sayıda kütüphane ve araç
- **Güçlü Topluluk** - Facebook ve büyük bir topluluk tarafından desteklenir

## Sonuç

React, modern web uygulamaları geliştirmek için mükemmel bir seçimdir.`,
    category: "Web Geliştirme",
    date: "2026-05-01",
    tags: ["react", "javascript", "frontend"],
    image: ""
  },
  {
    id: 2,
    title: "ASP.NET Core ile Backend Geliştirme",
    content: `# ASP.NET Core ile Backend Geliştirme

ASP.NET Core, Microsoft'un modern, performanslı ve cross-platform web framework'üdür.

## Avantajları

- **Cross-platform** - Windows, Linux, macOS'te çalışır
- **Yüksek Performans** - Benchmarks'ta lider
- **Dependency Injection** - Built-in DI desteği
- **Güvenlik** - Identity, JWT, OAuth entegrasyonları

## Kullanım Alanları

- RESTful API'ler
- Web Uygulamaları
- Microservices
- Realtime uygulamalar (SignalR ile)`,
    category: "Backend",
    date: "2026-05-03",
    tags: ["aspnetcore", "csharp", "backend", "api"],
    image: ""
  },
  {
    id: 3,
    title: "Tailwind CSS ile Stil Yönetimi",
    content: `# Tailwind CSS ile Stil Yönetimi

Tailwind CSS, utility-first yaklaşımıyla çalışan modern bir CSS framework'üdür.

## Neden Tailwind?

- **Hızlı Geliştirme** - CSS yazmadan direkt class'ları kullan
- **Özelleştirilebilir** - config dosyası ile kolayca tema oluştur
- **Daha Az CSS** - Sadece kullandığın class'lar build'e dahil olur
- **Responsive Tasarım** - built-in responsive utilities

## Örnek Kullanım

\`\`\`jsx
<div className="bg-blue-500 text-white p-4 rounded-lg shadow-lg hover:bg-blue-600 transition">
  Tailwind ile hızlı prototip
</div>
\`\`\``,
    category: "CSS",
    date: "2026-05-05",
    tags: ["tailwind", "css", "frontend", "design"],
    image: ""
  },
  {
    id: 4,
    title: "SignalR ile Gerçek Zamanlı Uygulamalar",
    content: `# SignalR ile Gerçek Zamanlı Uygulamalar

SignalR, ASP.NET Core ile gerçek zamanlı web uygulamaları geliştirmek için kullanılan bir kütüphanedir.

## Özellikleri

- **WebSocket Desteği** - En verimli bağlantı
- **Fallback Mekanizması** - WebSocket desteklenmezse otomatik düşük seviyeli protokoller
- **Hub API** - Sunucudan istemciye çağrı yapma imkanı
- **Grup Yönetimi** - Kullanıcıları gruplara ayırma

## Kullanım Senaryoları

- Canlı sohbet uygulamaları
- Canlı bildirimler
- Gerçek zamanlı dashboard
- Online oyunlar`,
    category: "Real-time",
    date: "2026-05-07",
    tags: ["signalr", "realtime", "aspnetcore", "websocket"],
    image: ""
  }
];

const Blog = () => {
  const [posts] = useLocalStorage('blogPosts', DEFAULT_BLOG_POSTS);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { searchTerm, setSearchTerm, filteredItems } = useSearch(posts, ['title', 'content', 'category', 'tags']);

  const categories = ['all', ...new Set(posts.map(p => p.category).filter(Boolean))];

  const displayPosts = filteredItems.filter(p => selectedCategory === 'all' || p.category === selectedCategory);

  if (selectedPost) {
    return (
      <div className="space-y-8 animate-fade-in">
        <button
          onClick={() => setSelectedPost(null)}
          className="text-[var(--accent)] hover:text-[var(--accent)]/80 flex items-center space-x-1 transition"
        >
          <FiArrowRight className="rotate-180" />
          <span>Geri Dön</span>
        </button>
        
        <article className="bg-[var(--bg)] rounded-xl shadow-md border border-[var(--border)] p-8">
          <h1 className="text-3xl font-bold text-[var(--text-h)] mb-2">{selectedPost.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-[var(--text)] mb-4">
            <span className="flex items-center space-x-1">
              <FiCalendar /> 
              <span>{new Date(selectedPost.date).toLocaleDateString('tr-TR')}</span>
            </span>
            <span className="flex items-center space-x-1">
              <FiTag /> 
              <span>{selectedPost.category}</span>
            </span>
          </div>
          <div className="prose max-w-none">
            <ReactMarkdown>{selectedPost.content}</ReactMarkdown>
          </div>
          <div className="mt-6 pt-4 border-t border-[var(--border)]">
            <p className="text-sm text-[var(--text)]">
              Etiketler: {selectedPost.tags?.map(tag => `#${tag} `).join(' ')}
            </p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-r from-[var(--accent)] to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <FiBookOpen className="text-3xl" />
          <h1 className="text-3xl font-bold">Blog</h1>
        </div>
        <p className="text-white/80">Yazılım, teknoloji ve kişisel gelişim hakkında yazılar</p>
      </div>

      {/* 🔥 ARAMA VE KATEGORİLER - YAN YANA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Yazı Ara */}
        <div className="bg-[var(--bg)] rounded-xl shadow-md p-4 border border-[var(--border)]">
          <h3 className="font-semibold text-[var(--text-h)] mb-3">Yazı Ara</h3>
          <SearchBar 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            placeholder="Başlık, içerik veya kategori ara..."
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
                    ({posts.filter(p => cat === 'all' || p.category === cat).length})
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* YAZILAR */}
      <div>
        {displayPosts.length === 0 ? (
          <div className="bg-[var(--bg)] rounded-xl shadow-md p-12 text-center border border-[var(--border)]">
            <FiBookOpen className="text-4xl text-[var(--text)] mx-auto mb-3 opacity-50" />
            <p className="text-[var(--text)]">Aradığınız kriterde yazı bulunamadı.</p>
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
            {displayPosts.map(post => (
              <div 
                key={post.id} 
                className="bg-[var(--bg)] rounded-xl shadow-md border border-[var(--border)] p-5 hover:shadow-lg transition cursor-pointer group"
                onClick={() => setSelectedPost(post)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-[var(--text-h)] group-hover:text-[var(--accent)] transition">
                    {post.title}
                  </h2>
                  <span className="text-xs bg-[var(--accent-bg)] text-[var(--accent)] px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                
                <div className="flex items-center space-x-3 text-xs text-[var(--text)] mb-3">
                  <span className="flex items-center space-x-1">
                    <FiCalendar size={12} />
                    <span>{new Date(post.date).toLocaleDateString('tr-TR')}</span>
                  </span>
                  <div className="flex gap-1">
                    {post.tags?.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-xs text-[var(--text)]/60">#{tag}</span>
                    ))}
                    {post.tags?.length > 2 && (
                      <span className="text-xs text-[var(--text)]/60">+{post.tags.length - 2}</span>
                    )}
                  </div>
                </div>
                
                <p className="text-[var(--text)] text-sm line-clamp-3 mb-3">
                  {post.content?.substring(0, 150)}...
                </p>
                
                <div className="flex justify-end">
                  <span className="text-[var(--accent)] text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Devamını Oku <FiArrowRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;