import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CATEGORY_ICONS = {
  'beauty': 'spa', 'fragrances': 'air_freshener', 'furniture': 'chair',
  'groceries': 'local_mall', 'home-decoration': 'home', 'kitchen-accessories': 'kitchen',
  'laptops': 'laptop', 'mens-shirts': 'checkroom', 'mens-shoes': 'steps',
  'mens-watches': 'watch', 'mobile-accessories': 'smartphone', 'motorcycle': 'two_wheeler',
  'skin-care': 'face_retouching_natural', 'smartphones': 'phone_iphone',
  'sports-accessories': 'sports_soccer', 'sunglasses': 'visibility',
  'tablets': 'tablet', 'tops': 'styler', 'vehicle': 'directions_car',
  'womens-bags': 'shopping_bag', 'womens-dresses': 'checkroom',
  'womens-jewellery': 'diamond', 'womens-shoes': 'steps', 'womens-watches': 'watch',
};

export default function Home() {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('https://dummyjson.com/products?limit=6&sortBy=rating&order=desc').then(r => r.json()),
      fetch('https://dummyjson.com/products/categories').then(r => r.json()),
    ]).then(([prodData, catData]) => {
      setTrending(prodData.products || []);
      setCategories(catData.slice(0, 6));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] hidden md:block">
        <div className="flex justify-between items-center px-8 h-20 w-full max-w-7xl mx-auto">
          <Link className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent" to="/home">GKEE</Link>
          <div className="flex-1 flex justify-end items-center space-x-8 pr-8">
            <div className="relative w-64 group">
              <input className="w-full bg-surface-container-highest border-0 rounded-full py-2 pl-4 pr-10 text-on-surface placeholder-on-surface-variant focus:ring-0 focus:outline-none focus:bg-surface-bright transition-all text-sm" placeholder="Search products..." type="text" />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-xl">search</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <Link className="text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1 tracking-tight" to="/home">Shop</Link>
            <Link className="text-slate-300 hover:text-white transition-colors tracking-tight px-2 rounded-md" to="/categories">Categories</Link>
            <Link className="text-slate-300 hover:text-white transition-colors tracking-tight px-2 rounded-md" to="/cart">Cart</Link>
          </div>
        </div>
      </nav>
      <main className="pt-0 md:pt-20">
        <section className="relative w-full h-[600px] md:h-[870px] flex items-center overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 z-0">
            <img alt="Hero" className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOOwRwTfAdqOZ2C1DgE_aAB0hGKGYMkujH3AD7IoVPheBiYP0DLiUWV-nL24ys-yfjFSFZn5YXR-DeUwGTdF2a50AhJx5De452X_2C7gsrzRuqKfhn_qpxe4fRz7YOj0wXeZSbk9YBaTuV2FmtW644_Fn09NhmR4ene6aKciOXNmJ-496fm03OZA0NDfM-oZYrqjq6-ceouhcz8-oTWyeL4H-DyWMTBn-ApeXkuv3hBXtpWoZ9uhZwtDEqFoOcA1tPJ4hBmblFqjnZ" />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent"></div>
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start pt-20">
            <span className="text-secondary tracking-[0.2em] text-xs font-bold uppercase mb-4 opacity-80">Curated Excellence</span>
            <h1 className="text-5xl md:text-7xl font-black text-on-surface leading-[1.1] tracking-[-0.03em] max-w-2xl mb-6 drop-shadow-2xl">Discover The<br/>Art Of Living</h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">Explore a handpicked selection of premium goods, curated for the modern connoisseur.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button onClick={() => navigate('/categories')} className="bg-gradient-to-r from-primary to-secondary text-surface-container-lowest font-bold py-4 px-10 rounded-full transition-all shadow-[0_0_20px_rgba(0,227,253,0.3)] hover:shadow-[0_0_30px_rgba(0,227,253,0.5)] flex items-center space-x-2 group">
                <span>Shop Now</span><span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button onClick={() => navigate('/chatbot')} className="glass-panel text-on-surface font-medium py-4 px-10 rounded-full hover:bg-surface-variant/60 transition-all border border-outline-variant/20">Ask AI Concierge</button>
            </div>
          </div>
        </section>
        <section className="py-24 bg-surface-container-low px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div><h2 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-2">Categories</h2><p className="text-on-surface-variant">Explore our curated collections</p></div>
              <Link className="text-primary hover:text-secondary text-sm font-bold flex items-center space-x-1" to="/categories"><span>View All</span><span className="material-symbols-outlined text-sm">arrow_forward</span></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
              {categories.map(cat => (
                <Link key={cat.slug} to={`/categories?cat=${cat.slug}`} className="group relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-surface-container-highest aspect-square flex flex-col justify-end p-8 border border-outline-variant/10 hover:border-secondary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,227,253,0.15)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-surface-container-highest to-surface-dim z-0"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-dim/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                  <div className="relative z-10 flex flex-col items-start h-full justify-between">
                    <div className="w-16 h-16 rounded-full glass-panel flex items-center justify-center border border-white/5 group-hover:scale-110 transition-all duration-500">
                      <span className="material-symbols-outlined text-3xl text-primary">{CATEGORY_ICONS[cat.slug] || 'category'}</span>
                    </div>
                    <div><h3 className="text-xl md:text-2xl font-bold text-on-surface group-hover:text-secondary transition-colors">{cat.name}</h3><p className="text-sm text-on-surface-variant mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Browse collection</p></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="py-24 bg-surface px-6 md:px-0">
          <div className="max-w-7xl mx-auto md:px-12 mb-12">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-2">Trending Now</h2>
            <div className="flex justify-between items-center"><p className="text-on-surface-variant">Most desired pieces this week</p><Link className="text-primary hover:text-secondary text-sm font-bold flex items-center space-x-1" to="/categories"><span>View All</span><span className="material-symbols-outlined text-sm">arrow_forward</span></Link></div>
          </div>
          <div className="flex overflow-x-auto gap-8 pb-12 pt-4 px-6 md:px-12 no-scrollbar snap-x snap-mandatory">
            {loading ? Array.from({length:3}).map((_,i) => (<div key={i} className="snap-center shrink-0 w-[80vw] md:w-[400px] animate-pulse"><div className="rounded-[2rem] bg-surface-container-highest aspect-[3/4] mb-6"></div><div className="h-5 bg-surface-container-highest rounded w-3/4 mb-2"></div><div className="h-4 bg-surface-container-highest rounded w-1/2"></div></div>)) : trending.map((product, idx) => (
              <Link key={product.id} to={`/product?id=${product.id}`} className={`snap-center shrink-0 ${idx===0?'w-[80vw] md:w-[400px]':'w-[70vw] md:w-[350px] mt-8 opacity-80 hover:opacity-100'} flex flex-col group relative transition-opacity`}>
                <div className="rounded-[2rem] overflow-hidden bg-surface-container-highest aspect-[3/4] relative mb-6">
                  <img alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={product.thumbnail} />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-surface-dim/90 to-transparent"><span className="bg-surface-bright/80 backdrop-blur-md text-on-surface text-[10px] uppercase tracking-widest font-bold py-1 px-3 rounded-full border border-white/10">{product.availabilityStatus}</span></div>
                </div>
                <div><h4 className="text-xl font-bold text-on-surface mb-1">{product.title}</h4><p className="text-on-surface-variant text-sm mb-3">{product.category}</p>
                  <div className="flex justify-between items-center"><span className={`font-bold text-lg ${idx===0?'text-secondary':'text-on-surface'}`}>${product.price.toFixed(2)}</span><div className="flex items-center gap-1"><span className="material-symbols-outlined text-amber-400 text-sm" style={{fontVariationSettings:"'FILL' 1"}}>star</span><span className="text-on-surface-variant text-sm">{product.rating.toFixed(1)}</span></div></div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <button onClick={() => navigate('/chatbot')} className="fixed bottom-24 md:bottom-10 right-6 md:right-10 w-14 h-14 bg-surface-bright rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-outline-variant/30 flex items-center justify-center text-secondary hover:bg-secondary hover:text-surface-container-lowest transition-all duration-300 z-[60] group"><span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">smart_toy</span></button>
      <footer className="w-full border-t border-white/5 pt-12 bg-slate-950 pb-32 md:pb-8">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col space-y-4"><span className="text-lg font-bold text-white">GKEE</span><p className="text-sm text-slate-400">Curating excellence for the modern lifestyle.</p></div>
          <div className="flex flex-col space-y-3"><h5 className="text-on-surface font-bold mb-2">Legal</h5><Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Privacy Policy</Link><Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Terms of Service</Link></div>
          <div className="flex flex-col space-y-3"><h5 className="text-on-surface font-bold mb-2">Support</h5><Link className="text-slate-500 hover:text-white transition-colors text-sm" to="/chatbot">Contact Support</Link><Link className="text-slate-500 hover:text-white transition-colors text-sm" to="/tracking">Track Order</Link></div>
          <div className="flex flex-col space-y-4 justify-end"><p className="text-xs text-slate-500 mt-auto">&copy; 2024 GKEE</p></div>
        </div>
      </footer>
      <nav className="fixed bottom-0 w-full z-50 rounded-t-[3rem] bg-slate-950/80 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.3)] md:hidden">
        <div className="fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-6 pt-2">
          <Link className="flex flex-col items-center bg-gradient-to-br from-violet-600 to-cyan-500 text-white rounded-full p-3 shadow-[0_0_20px_rgba(0,227,253,0.3)] scale-90" to="/home"><span className="material-symbols-outlined mb-1">home</span><span className="text-[10px] uppercase tracking-widest font-bold">Home</span></Link>
          <Link className="flex flex-col items-center text-slate-400 p-3" to="/categories"><span className="material-symbols-outlined mb-1">search</span><span className="text-[10px] uppercase tracking-widest font-bold">Search</span></Link>
          <Link className="flex flex-col items-center text-slate-400 p-3" to="/cart"><span className="material-symbols-outlined mb-1">shopping_cart</span><span className="text-[10px] uppercase tracking-widest font-bold">Cart</span></Link>
          <Link className="flex flex-col items-center text-slate-400 p-3" to="/chatbot"><span className="material-symbols-outlined mb-1">smart_toy</span><span className="text-[10px] uppercase tracking-widest font-bold">AI</span></Link>
        </div>
      </nav>
    </>
  );
}
