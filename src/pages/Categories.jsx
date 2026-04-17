import React from 'react';
import { Link } from 'react-router-dom';

export default function Categories() {
  return (
    <>
{/* TopNavBar */}
<nav className="hidden md:flex justify-between items-center px-8 h-20 w-full fixed top-0 z-50 bg-slate-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">GKEE</div>
<div className="flex gap-8 font-['Inter'] tracking-tight">
<Link className="text-slate-300 hover:text-white transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-lg" to="/home">Shop</Link>
<Link className="text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1 px-3 py-2" to="/categories">Categories</Link>
<Link className="text-slate-300 hover:text-white transition-colors hover:bg-white/5 duration-300 px-3 py-2 rounded-lg" to="/product">Featured</Link>
</div>
<div className="flex items-center gap-4 text-violet-500 dark:text-violet-400">
<button className="hover:bg-white/5 transition-all duration-300 p-2 rounded-full"><span className="material-symbols-outlined">language</span></button>
<button className="hover:bg-white/5 transition-all duration-300 p-2 rounded-full"><span className="material-symbols-outlined">dark_mode</span></button>
</div>
</nav>
<main className="flex-grow pt-24 pb-32 md:pb-12 max-w-[1600px] mx-auto w-full px-6 flex flex-col gap-12">
{/* Breadcrumbs */}
<div className="text-sm font-medium text-on-surface-variant flex items-center gap-2">
<Link className="hover:text-secondary transition-colors" to="#">Home</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<Link className="hover:text-secondary transition-colors" to="#">Electronics</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<span className="text-on-surface">Audio & Headphones</span>
</div>
<div className="flex flex-col lg:flex-row gap-12 items-start">
{/* Sidebar Filters */}
<aside className="w-full lg:w-72 flex-shrink-0 flex flex-col gap-8 sticky top-28 bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
<div>
<h3 className="text-lg font-bold text-on-surface mb-4">Filters</h3>
<div className="mb-6">
<h4 className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest mb-3">Price Range</h4>
<div className="flex items-center gap-2">
<input className="w-full bg-surface-container-highest border-none rounded-lg p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary/20" placeholder="Min" type="text"/>
<span className="text-on-surface-variant">-</span>
<input className="w-full bg-surface-container-highest border-none rounded-lg p-2 text-sm text-on-surface focus:ring-1 focus:ring-primary/20" placeholder="Max" type="text"/>
</div>
</div>
<div className="mb-6">
<h4 className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest mb-3">Category</h4>
<div className="flex flex-col gap-2">
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center group-hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[14px] text-transparent group-hover:text-primary transition-colors">check</span>
</div>
<span className="text-on-surface group-hover:text-secondary transition-colors">Headphones</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded bg-primary border-none flex items-center justify-center">
<span className="material-symbols-outlined text-[14px] text-surface">check</span>
</div>
<span className="text-secondary font-medium">Earbuds</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center group-hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[14px] text-transparent group-hover:text-primary transition-colors">check</span>
</div>
<span className="text-on-surface group-hover:text-secondary transition-colors">Speakers</span>
</label>
</div>
</div>
</div>
</aside>
{/* Product Grid Area */}
<div className="flex-grow flex flex-col gap-8">
<header className="flex justify-between items-end">
<div>
<h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-2">Audio & Headphones</h1>
<p className="text-on-surface-variant">Showing 124 premium items</p>
</div>
<div className="hidden sm:flex items-center gap-4 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/20">
<span className="text-sm text-on-surface-variant">Sort by:</span>
<select className="bg-transparent border-none text-on-surface text-sm focus:ring-0 cursor-pointer outline-none">
<option>Recommended</option>
<option>Newest</option>
<option>Price: Low to High</option>
<option>Price: High to Low</option>
</select>
</div>
</header>
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
{/* Product Card 1 */}
<article className="bg-surface-container-low rounded-xl overflow-hidden group relative hover:shadow-[0_0_20px_rgba(0,227,253,0.15)] transition-shadow duration-300 flex flex-col">
<div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
<button className="w-10 h-10 rounded-full bg-surface-variant/40 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-tertiary transition-colors border border-outline-variant/20">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
<div className="aspect-[4/5] bg-surface-container-highest relative overflow-hidden flex-shrink-0">
<img alt="Product Image" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" data-alt="high-end over-ear headphones in matte black, resting on a dark reflective surface with moody dramatic studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB152ElFO1TDmRDZ_XCen6f4jWs3hIq90MzFDj-m853_V4MR3KU5qVw9LF5q3KZYW4DyDaGZSG3nGc6yfcGOT3V_6xX-ZMxE8FRUykeLFR2KQJE9v9aJiIGjVecwd_mRZzKyLc67TJwUP11RHKdkRUO_uqcwPYLkheRFjxyzc6G26ZZKj5TPmMWbWgGHpbf4QEWETcLBUZB7-TJhxtOQzYC456OTpp2-DslUq7Xv8goPWGMqmZGInMji7ypiDcuDNTUSiNCEwNjPpkk"/>
</div>
<div className="p-6 flex flex-col flex-grow justify-between gap-4">
<div>
<h3 className="text-lg font-bold text-on-surface mb-1 group-hover:text-secondary transition-colors">Sonic Pro Over-Ear</h3>
<p className="text-sm text-on-surface-variant line-clamp-2">Active noise cancellation with 40-hour battery life and premium memory foam cups.</p>
</div>
<div className="flex items-center justify-between mt-auto">
<span className="text-xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">$299.00</span>
<button className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:text-surface transition-all">
<span className="material-symbols-outlined text-[20px]">shopping_cart</span>
</button>
</div>
</div>
</article>
{/* Product Card 2 */}
<article className="bg-surface-container-low rounded-xl overflow-hidden group relative hover:shadow-[0_0_20px_rgba(0,227,253,0.15)] transition-shadow duration-300 flex flex-col">
<div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
<button className="w-10 h-10 rounded-full bg-surface-variant/40 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-tertiary transition-colors border border-outline-variant/20">
<span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
</button>
</div>
<div className="aspect-[4/5] bg-surface-container-highest relative overflow-hidden flex-shrink-0">
<img alt="Product Image" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" data-alt="sleek true wireless earbuds and charging case in soft white, macro shot on subtle gray background with soft diffused lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD--R0mGShgxCwf1qqlzHl_p0RPRU3LcYY9riOIoA-dHkro4_c7UgnIIDLrxoaGZXGR7w3KabwQy3eRHtBWmrD9FOuNznodXrax3SdxrdehDF5C7JUk9QyZkiktBINomMDCXySzFrtQLK2X2ylktZVtWviIOb6shrem2CYZhiLjOj86mT5nIlRLuGmic32BF4yffKbBT5XJGxhs3FxH1FKbH1BiJVkErIBveWnThf97AVxLIniIwJkIOJ_d5vW8-E9ibYxKLlNBxbpM"/>
</div>
<div className="p-6 flex flex-col flex-grow justify-between gap-4">
<div>
<h3 className="text-lg font-bold text-on-surface mb-1 group-hover:text-secondary transition-colors">Aura True Wireless</h3>
<p className="text-sm text-on-surface-variant line-clamp-2">Crystal clear audio in an ultra-compact design. IPX4 water resistant.</p>
</div>
<div className="flex items-center justify-between mt-auto">
<span className="text-xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">$149.00</span>
<button className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:text-surface transition-all">
<span className="material-symbols-outlined text-[20px]">shopping_cart</span>
</button>
</div>
</div>
</article>
{/* Product Card 3 */}
<article className="bg-surface-container-low rounded-xl overflow-hidden group relative hover:shadow-[0_0_20px_rgba(0,227,253,0.15)] transition-shadow duration-300 flex flex-col">
<div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
<button className="w-10 h-10 rounded-full bg-surface-variant/40 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-tertiary transition-colors border border-outline-variant/20">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
<div className="aspect-[4/5] bg-surface-container-highest relative overflow-hidden flex-shrink-0">
<img alt="Product Image" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" data-alt="premium minimalist smart speaker in slate grey, sitting on a wooden shelf with warm ambient lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClNitSmBRaS5i21UH4W59aptwmZdDOwDILx7ZxyzoCFIfno0BgrYVctJdjQWVKQMSYRHjEB-dsF2iVbeWSivv4HX_8u7gkUF6QV3HgQ0mdVE2ZwcmSStJvQh57GTB_mxosqxYN4P60qyBOrf7KWJnJzlB5_P3cobK-wWVdDhsmubYe90Ro1H7d-JRnzhFWoeWbpRpUb_WUZRQB-ORGkfkvnxBuob0sHUp7TFQC28lkLeddgLLfXD35ViPrnZoh7xGOCbFh9XuRyzh3"/>
</div>
<div className="p-6 flex flex-col flex-grow justify-between gap-4">
<div>
<h3 className="text-lg font-bold text-on-surface mb-1 group-hover:text-secondary transition-colors">Echo Base Station</h3>
<p className="text-sm text-on-surface-variant line-clamp-2">Room-filling sound with integrated smart home controls and deep bass.</p>
</div>
<div className="flex items-center justify-between mt-auto">
<span className="text-xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">$199.00</span>
<button className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:text-surface transition-all">
<span className="material-symbols-outlined text-[20px]">shopping_cart</span>
</button>
</div>
</div>
</article>
</div>
{/* Pagination / Load More */}
<div className="flex justify-center mt-8">
<button className="px-8 py-3 rounded-full bg-surface-variant/40 backdrop-blur-md text-on-surface font-semibold hover:bg-surface-variant hover:text-secondary transition-all border border-outline-variant/20">
                        Load More Products
                    </button>
</div>
</div>
</div>
{/* Recommended Section */}
<section className="mt-16 pt-16 border-t border-outline-variant/20">
<h2 className="text-2xl font-bold mb-8">Recommended For You</h2>
<div className="flex gap-6 overflow-x-auto pb-8 snap-x">
{/* Mini Card 1 */}
<div className="w-64 flex-shrink-0 bg-surface-container-low rounded-xl p-4 snap-start border border-outline-variant/10 hover:border-primary/30 transition-colors cursor-pointer group">
<div className="aspect-square bg-surface-container-highest rounded-lg mb-4 overflow-hidden">
<img alt="Accessory" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="premium braided audio cable coiled neatly on a dark surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN9aNicxkeQ0bNW6Ro-oxX_egxGgIzB21H_M0vVGUbiFUvCNZmZlsMS1dmg2RRN3ofEsDgXUvBNP_6ydFLg0Bpvh3FkzSrGaZbVYi47yCK04cI9gAkEdqhkqp2yPEUTqKE52g5ETXbla34l16vSbKMKmU8He55hDn41lnsHkifFO2oLV0DhhI-ZvaoiLMBC4rWY1aFNu_aJAKbD6tfUBLXPiXJXDaB_r6K8NcAmjrlB6XBrVV2jX92yzioO-sFkY2SjtLWdvRA93NL"/>
</div>
<h4 className="font-semibold text-on-surface mb-1 group-hover:text-secondary transition-colors">Audiophile Cable Pro</h4>
<p className="text-primary font-bold">$45.00</p>
</div>
{/* Mini Card 2 */}
<div className="w-64 flex-shrink-0 bg-surface-container-low rounded-xl p-4 snap-start border border-outline-variant/10 hover:border-primary/30 transition-colors cursor-pointer group">
<div className="aspect-square bg-surface-container-highest rounded-lg mb-4 overflow-hidden">
<img alt="Accessory" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="sleek modern headphone stand holding over-ear headphones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLDiuKnrjXOyBC07iGskZ5fd111XEdstgWbU6e-8oMHcCBvI7ZLoBEzjjZ-xRAg8BmDrXSoDHrPkKy3FElNOz4LypMu-iFFCggslF2CnSnyjqCyd2r2PQEzfR7stkiqrw4giVmTpBw8Jz4aOrpC6sPBEDqkjT6ECLaarrRST9b4kJ3iEbnUdGHuPav6RFJYTEVvK7KNadWS5DEimpnemsCLBcNB6_WYAmGDopsFYukEM3iRb9LuwCUWA8A5Lgv7ujzBJDQWxWTbgh3"/>
</div>
<h4 className="font-semibold text-on-surface mb-1 group-hover:text-secondary transition-colors">Alloy Headphone Stand</h4>
<p className="text-primary font-bold">$60.00</p>
</div>
</div>
</section>
</main>
{/* BottomNavBar */}
<nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-6 pt-2 bg-slate-950/80 backdrop-blur-2xl rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.3)] z-50">
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/home">
<span className="material-symbols-outlined text-[24px] mb-1">home</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Home</span>
</Link>
<Link className="flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 to-cyan-500 text-white rounded-full p-3 shadow-[0_0_20px_rgba(0,227,253,0.3)] scale-90 transition-transform" to="/categories">
<span className="material-symbols-outlined text-[24px] mb-1">search</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Search</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/cart">
<span className="material-symbols-outlined text-[24px] mb-1">shopping_cart</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Cart</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/chatbot">
<span className="material-symbols-outlined text-[24px] mb-1">person</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Profile</span>
</Link>
</nav>
{/* Footer */}
<footer className="w-full border-t border-white/5 pt-12 pb-8 bg-slate-950 mt-auto">
<div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm leading-relaxed text-slate-400">
<div>
<div className="text-lg font-bold text-white mb-4">GKEE</div>
<p>© 2024 GKEE – Trusted Shopping Experience</p>
</div>
<div className="flex flex-col gap-2">
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Privacy Policy</Link>
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Terms of Service</Link>
</div>
<div className="flex flex-col gap-2">
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Shipping Info</Link>
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Contact Support</Link>
</div>
</div>
</footer>
    </>
  );
}
