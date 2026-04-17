import React from 'react';
import { Link } from 'react-router-dom';

export default function Cart() {
  return (
    <>
{/* TopNavBar (Web Only) */}
<header className="hidden md:flex justify-between items-center px-8 h-20 w-full fixed top-0 z-50 bg-slate-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] font-['Inter'] tracking-tight">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
            GKEE
        </div>
<nav className="flex gap-8">
<Link className="text-slate-300 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 rounded-lg px-4 py-2" to="/home">Shop</Link>
<Link className="text-slate-300 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 rounded-lg px-4 py-2" to="/categories">Categories</Link>
<Link className="text-slate-300 hover:text-white transition-colors hover:bg-white/5 transition-all duration-300 rounded-lg px-4 py-2" to="/product">Featured</Link>
</nav>
<div className="flex items-center gap-4 text-violet-500 dark:text-violet-400">
<button className="hover:bg-white/5 p-2 rounded-full transition-all duration-300">
<span className="material-symbols-outlined" data-icon="language">language</span>
</button>
<button className="hover:bg-white/5 p-2 rounded-full transition-all duration-300">
<span className="material-symbols-outlined" data-icon="dark_mode">dark_mode</span>
</button>
</div>
</header>
{/* Main Content Canvas */}
<main className="flex-grow pt-8 md:pt-32 pb-32 md:pb-24 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12">
{/* Cart Items Section */}
<section className="flex-1 flex flex-col gap-8">
<div>
<h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">Your Curated Selection</h1>
<p className="text-on-surface-variant text-lg">3 items in your cart.</p>
</div>
<div className="flex flex-col gap-6">
{/* Cart Item 1 */}
<article className="bg-surface-container-low rounded-xl p-4 flex flex-col sm:flex-row gap-6 items-center shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
<div className="w-full sm:w-48 h-48 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-surface-container relative">
<img alt="Product Image" className="w-full h-full object-cover mix-blend-luminosity opacity-80" data-alt="high fashion sneaker in vivid red against dark minimal background, studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEEHf7qGqcTlNd2YeYIowQRmxl1nugV-0DlW1Ur1YA8WupJH8qMrIXHMunKi89B4XHa32nyj-JVePojkT71Xa7QG1jGm35LASdGc6cmMF5rS01zCC405vzBovfS0yEjxb2XO7DKwzQoV8mj6PnfO4XV4FMMBtXuAbO7MV40_NzFf7e0J_XCfQUty1vm28n6yubJUjEDHPA1Bs6nVbtho_hGb9wy_kvRVJyF1ZVw6ncZbEgB8nYQ90hOxS2cyEuVszVaHhDcsHEhWSX"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent"></div>
</div>
<div className="flex-1 flex flex-col justify-between w-full">
<div className="flex justify-between items-start mb-4">
<div>
<h3 className="text-xl font-headline font-semibold text-on-surface">Crimson Velocity Runner</h3>
<p className="text-on-surface-variant text-sm mt-1">Size: 10 US | Color: True Red</p>
</div>
<button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error/10">
<span className="material-symbols-outlined" data-icon="delete">delete</span>
</button>
</div>
<div className="flex justify-between items-end">
<div className="flex items-center gap-4 bg-surface-container-highest rounded-full px-4 py-2 border border-outline-variant/20">
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
</button>
<span className="font-bold text-on-surface w-4 text-center">1</span>
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="add">add</span>
</button>
</div>
<div className="text-2xl font-headline font-bold text-on-surface">
                                $245.00
                            </div>
</div>
</div>
</article>
{/* Cart Item 2 */}
<article className="bg-surface-container-low rounded-xl p-4 flex flex-col sm:flex-row gap-6 items-center shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
<div className="w-full sm:w-48 h-48 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-surface-container relative">
<img alt="Product Image" className="w-full h-full object-cover mix-blend-luminosity opacity-80" data-alt="minimalist white smartwatch with sleek band resting on dark textured stone" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx1I4NMLT6_JGv_PtnpZursuS0oANfc2u0XqHS_tHwu1zhGfzxt2jEPy5nccEkyu1Gg8MNwUGoGTfqdA4qR8tMVi7rKMVIIDYPPr_B8I1TU2Gp5lg66YJUMAu0_5HfP03u7plQFJwtLzceQ8xGaGDQY9nn6Yj6WFLvBvic6tpwFYXy0Jv3EV8FWiNxhZxlTavl0aFwxY7u1txCLxu7cv5OOJjxz0W_lCpr3wuCwtdE4t1ws-bmajjz3NSIkYx-Lf1l5CATiyqa439h"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent"></div>
</div>
<div className="flex-1 flex flex-col justify-between w-full">
<div className="flex justify-between items-start mb-4">
<div>
<h3 className="text-xl font-headline font-semibold text-on-surface">Aura Chronograph Smartwatch</h3>
<p className="text-on-surface-variant text-sm mt-1">Band: Silicon White</p>
</div>
<button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error/10">
<span className="material-symbols-outlined" data-icon="delete">delete</span>
</button>
</div>
<div className="flex justify-between items-end">
<div className="flex items-center gap-4 bg-surface-container-highest rounded-full px-4 py-2 border border-outline-variant/20">
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
</button>
<span className="font-bold text-on-surface w-4 text-center">1</span>
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="add">add</span>
</button>
</div>
<div className="text-2xl font-headline font-bold text-on-surface">
                                $399.00
                            </div>
</div>
</div>
</article>
{/* Cart Item 3 */}
<article className="bg-surface-container-low rounded-xl p-4 flex flex-col sm:flex-row gap-6 items-center shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
<div className="w-full sm:w-48 h-48 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-surface-container relative">
<img alt="Product Image" className="w-full h-full object-cover mix-blend-luminosity opacity-80" data-alt="premium over-ear noise cancelling headphones in matte black, floating in dark studio environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSEmweEcktVVT9xD4vaND8WnKlVoUJaQwoDvc7W_x5SklZW1HP8CcOp2WiPiu0DeICvDerJ7zExGbuDmN0nS_H42Z2PyzdSYvRqKb1c5OWi3yGJCYXUa6ksYbkp4lVTwu2SE7yPKBMS1b4rPKc2QcFcdjfUkCF-Zfw9L2vgg9qtCqHZjyCCXWJZDLNxn1A8SgBo7NuGwa_ATXlsGvzqvYMdytQEJTkracHMBhtb9RJ9w8Ur3UzRmCZAfgf-wwjFlES6aZDlMwgzfAB"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent"></div>
</div>
<div className="flex-1 flex flex-col justify-between w-full">
<div className="flex justify-between items-start mb-4">
<div>
<h3 className="text-xl font-headline font-semibold text-on-surface">Echo Studio Over-Ear Headphones</h3>
<p className="text-on-surface-variant text-sm mt-1">Color: Obsidian Black</p>
</div>
<button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error/10">
<span className="material-symbols-outlined" data-icon="delete">delete</span>
</button>
</div>
<div className="flex justify-between items-end">
<div className="flex items-center gap-4 bg-surface-container-highest rounded-full px-4 py-2 border border-outline-variant/20">
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="remove">remove</span>
</button>
<span className="font-bold text-on-surface w-4 text-center">2</span>
<button className="text-on-surface-variant hover:text-secondary transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="add">add</span>
</button>
</div>
<div className="text-2xl font-headline font-bold text-on-surface">
                                $598.00
                            </div>
</div>
</div>
</article>
</div>
</section>
{/* Order Summary Side Panel */}
<aside className="w-full lg:w-[400px] shrink-0">
<div className="sticky top-32 bg-surface-variant/40 backdrop-blur-[20px] rounded-lg p-8 shadow-[0_40px_80px_rgba(0,0,0,0.15)] border border-outline-variant/20 flex flex-col gap-8">
<h2 className="text-2xl font-headline font-bold text-on-surface tracking-tight">Order Summary</h2>
{/* Promo Code */}
<div className="flex flex-col gap-3">
<label className="text-[0.75rem] font-bold tracking-[0.05em] uppercase text-on-surface-variant">Promo Code</label>
<div className="relative group">
<input className="w-full bg-surface-container-highest border-none rounded-full py-4 pl-6 pr-24 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Enter Promo Code" type="text"/>
<button className="absolute right-2 top-2 bottom-2 bg-surface-variant/40 backdrop-blur-[10px] text-primary px-4 rounded-full font-medium hover:bg-surface-variant/60 transition-colors text-sm border border-outline-variant/20">
                            Apply
                        </button>
</div>
</div>
<div className="w-full h-px bg-surface-container-low"></div>
{/* Price Breakdown */}
<div className="flex flex-col gap-4 font-body">
<div className="flex justify-between text-on-surface-variant">
<span>Subtotal</span>
<span className="text-on-surface font-medium">$1,242.00</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>Estimated Shipping</span>
<span className="text-secondary font-medium">Complimentary</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>Estimated Taxes</span>
<span className="text-on-surface font-medium">$111.78</span>
</div>
</div>
<div className="w-full h-px bg-surface-container-low"></div>
{/* Total */}
<div className="flex justify-between items-end">
<span className="text-xl font-headline font-semibold text-on-surface">Total</span>
<span className="text-3xl font-headline font-bold bg-gradient-to-r from-primary-dim to-secondary bg-clip-text text-transparent">
                        $1,353.78
                    </span>
</div>
{/* Checkout CTA */}
<button className="w-full bg-gradient-to-r from-primary to-secondary text-surface-dim font-bold rounded-full py-5 text-lg hover:shadow-[0_0_20px_rgba(0,227,253,0.3)] transition-all duration-300 mt-4 flex justify-center items-center gap-2 group">
                    Proceed to Checkout
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</button>
<p className="text-center text-xs text-on-surface-variant/60 flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[14px]" data-icon="lock">lock</span>
                    Secure Encrypted Checkout
                </p>
</div>
</aside>
</main>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-6 pt-2 bg-slate-950/80 backdrop-blur-2xl rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.3)] z-50">
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/home">
<span className="material-symbols-outlined mb-1" data-icon="home">home</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Home</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/categories">
<span className="material-symbols-outlined mb-1" data-icon="search">search</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Search</span>
</Link>
{/* Active Tab: Cart */}
<Link className="flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 to-cyan-500 text-white rounded-full p-3 shadow-[0_0_20px_rgba(0,227,253,0.3)] scale-90 transition-transform" to="/cart">
<span className="material-symbols-outlined mb-1" data-icon="shopping_cart">shopping_cart</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Cart</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/chatbot">
<span className="material-symbols-outlined mb-1" data-icon="person">person</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Profile</span>
</Link>
</nav>
{/* Footer */}
<footer className="w-full border-t border-white/5 pt-12 pb-8 bg-slate-950 max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mt-auto mb-20 md:mb-0">
<div>
<div className="text-lg font-bold text-white mb-4">GKEE</div>
<p className="text-sm leading-relaxed text-slate-400">© 2024 GKEE – Trusted Shopping Experience</p>
</div>
<div className="flex flex-col gap-2">
<Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Privacy Policy</Link>
<Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Terms of Service</Link>
</div>
<div className="flex flex-col gap-2">
<Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Shipping Info</Link>
<Link className="text-slate-500 hover:text-white transition-colors text-sm" to="#">Contact Support</Link>
</div>
</footer>
    </>
  );
}
