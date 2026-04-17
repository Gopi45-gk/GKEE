import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderConfirmation() {
  return (
    <>
<nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
<div className="flex justify-between items-center px-8 h-20 w-full max-w-7xl mx-auto">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">GKEE</div>
<div className="hidden md:flex gap-8 items-center">
<Link className="text-slate-300 hover:text-white transition-colors font-['Inter'] tracking-tight" to="/home">Shop</Link>
<Link className="text-slate-300 hover:text-white transition-colors font-['Inter'] tracking-tight" to="/categories">Categories</Link>
<Link className="text-slate-300 hover:text-white transition-colors font-['Inter'] tracking-tight" to="/product">Featured</Link>
</div>
<div className="flex gap-4 items-center">
<button className="text-violet-500 dark:text-violet-400 hover:bg-white/5 transition-all duration-300 p-2 rounded-full">
<span className="material-symbols-outlined" data-icon="language">language</span>
</button>
<button className="text-violet-500 dark:text-violet-400 hover:bg-white/5 transition-all duration-300 p-2 rounded-full">
<span className="material-symbols-outlined" data-icon="dark_mode">dark_mode</span>
</button>
</div>
</div>
</nav>
<main className="w-full max-w-5xl mx-auto px-6 pt-32 flex-grow flex flex-col gap-12">
<header className="text-center space-y-6">
<div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary-dim to-secondary mb-4 shadow-[0_0_40px_rgba(0,227,253,0.3)]">
<span className="material-symbols-outlined text-4xl text-on-primary-fixed" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
</div>
<h1 className="text-[3.5rem] font-bold tracking-tight leading-tight">Order Confirmed</h1>
<p className="text-[1rem] text-on-surface-variant max-w-lg mx-auto">Order ID: <span className="font-bold text-on-surface">#GK-987654321</span></p>
<div className="bg-surface-container-low rounded-lg p-6 inline-block mt-4 border border-outline-variant/20">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-secondary" data-icon="support_agent">support_agent</span>
<p className="text-[1rem] font-medium text-on-surface">We are confirming your order via call shortly.</p>
</div>
</div>
</header>
<section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
<div className="space-y-8">
<div className="bg-surface-container-high rounded-xl p-8 relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-br from-primary-dim/10 to-transparent pointer-events-none"></div>
<h2 className="text-[2rem] font-bold mb-8">Tracking Progress</h2>
<div className="relative pl-8 space-y-12">
<div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-surface-container-highest"></div>
<div className="absolute left-[15px] top-4 h-1/3 w-0.5 bg-gradient-to-b from-secondary to-primary-dim shadow-[0_0_10px_rgba(0,227,253,0.5)]"></div>
<div className="relative z-10 flex items-start gap-6">
<div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 -ml-4 shadow-[0_0_15px_rgba(0,227,253,0.4)]">
<span className="material-symbols-outlined text-sm text-on-primary-fixed" data-icon="inventory_2" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
</div>
<div>
<h3 className="text-[1rem] font-bold text-on-surface">Ordered</h3>
<p className="text-[0.75rem] text-on-surface-variant uppercase tracking-widest mt-1">Oct 24, 10:30 AM</p>
</div>
</div>
<div className="relative z-10 flex items-start gap-6">
<div className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-primary flex items-center justify-center shrink-0 -ml-4">
<span className="material-symbols-outlined text-sm text-primary" data-icon="local_shipping">local_shipping</span>
</div>
<div>
<h3 className="text-[1rem] font-bold text-on-surface">Shipped</h3>
<p className="text-[0.75rem] text-on-surface-variant uppercase tracking-widest mt-1">Estimated: Oct 25</p>
</div>
</div>
<div className="relative z-10 flex items-start gap-6 opacity-50">
<div className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-outline-variant flex items-center justify-center shrink-0 -ml-4">
<span className="material-symbols-outlined text-sm text-outline" data-icon="route">route</span>
</div>
<div>
<h3 className="text-[1rem] font-medium text-on-surface">Out for Delivery</h3>
</div>
</div>
<div className="relative z-10 flex items-start gap-6 opacity-50">
<div className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-outline-variant flex items-center justify-center shrink-0 -ml-4">
<span className="material-symbols-outlined text-sm text-outline" data-icon="home">home</span>
</div>
<div>
<h3 className="text-[1rem] font-medium text-on-surface">Delivered</h3>
</div>
</div>
</div>
</div>
<div className="bg-surface-container-low rounded-xl p-8 flex items-center gap-6">
<img alt="Delivery Executive" className="w-16 h-16 rounded-full object-cover" data-alt="Portrait of a smiling delivery executive in uniform, natural lighting, blurred urban background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkdEQGPSDHHgKhcKGejr6jVWxlI7wbsx04bZAujL9Uo7cv9g_0DnHdpfRgM-8g6GMj3umtKENHjLvSbfebWxZELoI-pFwBXMgtFfn4kL_oTkfsFgW27ny24rrje2T-b1ReXiCxUs9s7ft5mqhNmiu4fd5k340ieG13xFv-IbNvLvbtyiqyt7Q0etB5RshaeLN0pnTEN5zVllsogVXxoj3T4abNV1mhCSnwwkkbB7dOSSCOawEdzomF7NG0Z4UmnMER_-7sdlW9BFd4"/>
<div className="flex-grow">
<p className="text-[0.75rem] text-on-surface-variant uppercase tracking-widest mb-1">Your Delivery Partner</p>
<h3 className="text-[1rem] font-bold text-on-surface">Alex Mercer</h3>
<div className="flex items-center gap-1 text-secondary mt-1">
<span className="material-symbols-outlined text-sm" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="text-sm font-medium">4.9</span>
</div>
</div>
<button className="bg-surface-variant/40 backdrop-blur-md p-3 rounded-full hover:bg-surface-variant/60 transition-colors">
<span className="material-symbols-outlined text-primary" data-icon="call">call</span>
</button>
</div>
</div>
<div className="space-y-8">
<div className="bg-surface-container-high rounded-xl overflow-hidden h-[400px] relative">
<img alt="Map Route" className="w-full h-full object-cover opacity-80 mix-blend-screen" data-alt="Dark themed map interface showing a delivery route with glowing cyan line and marker points" data-location="New York" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9dckGF1rsmUetMUMajjdCByPgMZA5XyxHlzVj8MdZvxFZxqPf0RQEIE3lTj-yMPiSe3TNd2NqeRAoNeZ7vdF5EJlUTLBJVeYuHM7wnpoijyBf2_RpyE_G1iFkW5lW26yTeHPnQNYoxF1Tp29GhUmxZrFvdbxLTZAegz3jnYMpCWXlzYzoZO5uO9xe7bo0HORJo3FYXWtPUDn3vknutvxLHJV9h6wXxUpGNje9T4MnsUpe3DW-S2aTxr3e_wIJ6oCQJa313DGHlEW9"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-transparent to-transparent"></div>
<div className="absolute bottom-6 left-6 right-6 bg-surface-bright/80 backdrop-blur-xl p-4 rounded-lg flex items-center justify-between border border-outline-variant/20">
<div>
<p className="text-[0.75rem] text-on-surface-variant uppercase tracking-widest mb-1">ETA</p>
<p className="text-[1rem] font-bold text-secondary">35 mins</p>
</div>
<div className="text-right">
<p className="text-[0.75rem] text-on-surface-variant uppercase tracking-widest mb-1">Distance</p>
<p className="text-[1rem] font-bold text-on-surface">4.2 mi</p>
</div>
</div>
</div>
<div className="bg-surface-container-low rounded-xl p-8">
<h3 className="text-[1rem] font-bold mb-6">Order Summary</h3>
<div className="space-y-4">
<div className="flex justify-between items-center">
<span className="text-[1rem] text-on-surface-variant">Premium Wireless Headphones</span>
<span className="text-[1rem] font-medium">x1</span>
</div>
<div className="flex justify-between items-center">
<span className="text-[1rem] text-on-surface-variant">Protective Case</span>
<span className="text-[1rem] font-medium">x1</span>
</div>
<div className="h-px w-full bg-surface-container-highest my-4"></div>
<div className="flex justify-between items-center text-[1rem] font-bold">
<span>Total Paid</span>
<span className="text-secondary">$349.00</span>
</div>
</div>
</div>
</div>
</section>
</main>
<footer className="w-full border-t border-white/5 pt-12 pb-8 bg-slate-950 mt-24 hidden md:block">
<div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
<div>
<h4 className="text-lg font-bold text-white mb-4">GKEE</h4>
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
</div>
</footer>
    </>
  );
}
