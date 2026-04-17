import React from 'react';
import { Link } from 'react-router-dom';

export default function Waitlist() {
  return (
    <>
{/* TopNavBar */}
<nav className="fixed top-0 w-full z-50 bg-[#060e20]/80 backdrop-blur-xl tonal-shift bg-[#091328]/50">
<div className="flex justify-between items-center px-6 h-20 w-full max-w-screen-2xl mx-auto font-['Inter'] tracking-tight">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-[#834fff] to-[#00e3fd] bg-clip-text text-transparent">GKEE</div>
<div className="hidden md:flex items-center space-x-8">
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Curated</Link>
<Link className="text-[#00e3fd] font-bold hover:text-[#00e3fd] transition-colors duration-300" to="#">Waitlist</Link>
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Orders</Link>
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Profile</Link>
</div>
<div className="flex items-center gap-4">
<button className="active:scale-95 transition-transform text-[#dee5ff]/70 hover:text-[#00e3fd]">
<span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
</button>
<button className="active:scale-95 transition-transform text-[#dee5ff]/70 hover:text-[#00e3fd]">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
</div>
</div>
</nav>
{/* Hero Header */}
<header className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<span className="label-md uppercase tracking-[0.2em] text-secondary font-semibold mb-4 block">GKEE – Trusted Shopping Experience</span>
<h1 className="text-5xl md:text-7xl font-black tracking-tighter text-on-surface">Your Waitlist</h1>
</div>
<div className="flex items-center gap-4 bg-surface-container-high p-2 rounded-full border border-outline-variant/20">
<div className="px-6 py-2 bg-surface-bright rounded-full text-secondary font-bold text-sm">3 Items Pending</div>
<button className="p-2 hover:bg-surface-variant rounded-full transition-colors">
<span className="material-symbols-outlined" data-icon="tune">tune</span>
</button>
</div>
</div>
</header>
{/* Main Content: Waitlist Bento Grid */}
<main className="px-6 max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-12 gap-8">
{/* Featured Out of Stock Item (Asymmetric Large Card) */}
<div className="md:col-span-8 bg-surface-container-low rounded-xl overflow-hidden group">
<div className="flex flex-col md:flex-row h-full">
<div className="md:w-1/2 relative h-80 md:h-auto overflow-hidden">
<img alt="Premium Audio Gear" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="luxury high-fidelity wireless headphones in sleek charcoal finish floating in studio light with ethereal smoke trails" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6sPfbVd4bzimzVChzj3tgzDBKpIsKtOskHA4pbX-b-9zp9RM_8LrU6ElV8IYSZgK75KX3NbU5G5YI3FYEsiNwf0j5T0cQSfWnT2w5b2kUulF-LOrijPc11znanT5uE9OBUK0J6BKc2r8VfNtjju2tnwr-jEQAXBrVEKFT4z-UhCVRj3bAf_lfr22HpVqUrqDdMdpkMk8BxHzAx7CxD8DhWSOr4sbbB57ne6q6rJcuNM8BLVhiBuqQ2PoAlgJ3QHq5is8cfiKlCnJa"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent opacity-60"></div>
<div className="absolute top-6 left-6">
<span className="bg-secondary/20 backdrop-blur-md text-secondary border border-secondary/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">High Demand</span>
</div>
</div>
<div className="md:w-1/2 p-10 flex flex-col justify-between">
<div>
<h3 className="text-3xl font-bold text-on-surface mb-2">Sonic-X Phantom Edition</h3>
<p className="text-on-surface-variant body-lg mb-6 leading-relaxed">Precision-engineered audio with zero-latency spatial awareness. Currently undergoing final QA.</p>
<div className="space-y-4">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary" data-icon="event_available">event_available</span>
<span className="text-on-surface font-medium">Expected in 2 days</span>
</div>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary" data-icon="notifications_active">notifications_active</span>
<span className="text-on-surface-variant text-sm">SMS & Email Alerts Enabled</span>
</div>
</div>
</div>
<div className="mt-8 flex gap-4">
<button className="flex-1 bg-gradient-to-r from-primary-dim to-secondary text-on-primary font-bold py-4 rounded-full hover:shadow-[0_0_20px_rgba(0,227,253,0.3)] transition-all">
                                View Details
                            </button>
<button className="p-4 rounded-full border border-outline-variant/20 hover:bg-surface-variant transition-colors">
<span className="material-symbols-outlined" data-icon="delete">delete</span>
</button>
</div>
</div>
</div>
</div>
{/* Side Card: Notification Settings (Glassmorphism) */}
<div className="md:col-span-4 glass-panel rounded-xl p-8 border border-outline-variant/10 flex flex-col gap-8">
<div>
<h4 className="text-xl font-bold mb-4">Notification Hub</h4>
<p className="text-sm text-on-surface-variant">Manage how we reach you when your curated picks return to stock.</p>
</div>
<div className="space-y-6">
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary" data-icon="mail">mail</span>
<span className="font-medium">Email Push</span>
</div>
<div className="w-12 h-6 bg-secondary rounded-full relative">
<div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary" data-icon="sms">sms</span>
<span className="font-medium">SMS Alerts</span>
</div>
<div className="w-12 h-6 bg-secondary rounded-full relative">
<div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-outline" data-icon="app_settings_alt">app_settings_alt</span>
<span className="font-medium">App Banner</span>
</div>
<div className="w-12 h-6 bg-surface-container-highest rounded-full relative border border-outline-variant/30">
<div className="absolute left-1 top-1 w-4 h-4 bg-outline-variant rounded-full"></div>
</div>
</div>
</div>
<div className="mt-auto pt-8 border-t border-outline-variant/10">
<div className="bg-surface-container-highest/50 rounded-xl p-4 flex items-start gap-3">
<span className="material-symbols-outlined text-secondary" data-icon="info">info</span>
<p className="text-xs text-on-surface-variant">Waitlist members get 1-hour early access before public restock.</p>
</div>
</div>
</div>
{/* List of other items (Modern Card Pattern) */}
<div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Item 2 */}
<div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all group">
<div className="aspect-square rounded-lg overflow-hidden mb-6">
<img alt="Neo-Runner Pro" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="red athletic sneaker with glowing cyan accents on a dark reflective surface with cinematic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVjhbMUMoKOcS-fkkGU6X5xMPVGbqkPOUfcsrzRyO8FnVaK8EjOgHH2fcqHA1Mom_a77atPlQvWzXzExgGfYlE_CWVn-fZlc51EJS30j4n1vtZ9WBIcN0u1niTDH6JblmdSCkYPsq167aEmyEb6VqdWFN2id6SzJab0EFBx2Jq9vV2myNA-X1cU7XKLEbdb6a55spTaPb2iN4ljTp0A9RiibT0oRNDkFUPVFgvYIvqrH6DBPWxpSS0l1E6yplcpkWQ0fc-oozXzms2"/>
</div>
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="text-xl font-bold">Neo-Runner Pro</h4>
<p className="text-on-surface-variant text-sm">Vivid Red / Obsidian</p>
</div>
<span className="text-secondary font-bold">$189</span>
</div>
<div className="bg-surface-container-highest rounded-lg p-3 flex items-center justify-between mb-6">
<span className="text-xs font-semibold text-primary">Expected: Next Week</span>
<span className="material-symbols-outlined text-xs text-primary" data-icon="update">update</span>
</div>
<button className="w-full py-3 rounded-full border border-outline-variant/30 text-on-surface font-semibold hover:bg-surface-bright transition-colors">
                        Manage Alert
                    </button>
</div>
{/* Item 3 */}
<div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all group">
<div className="aspect-square rounded-lg overflow-hidden mb-6">
<img alt="Lunar Watch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="minimalist white wristwatch with clean dial and leather strap against a soft grey backdrop with soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSw42zqYnN20Am2EeKZfXO7nQe9TBC982PFsmTUJoQHN8A4fvPghbS5X6sWO6rC7-du0pRbxeqMRV0bCZtFWltDZRRjFbkL6gqPck09F3Z9d4FlRFwElP_pnVONdsnOUvqpq7rkAjdMki3cOz2OTEZNDWRgLG3CmKTuvLsdFjpTcFL9-MawZdzweQUlbT8XbsX2PK7jZWOpHTZ1HqA_oxOq-NkMtJ9lzXU1lQ7ZV_WlN8jWWJ1C41oFGe3Zac5Q1QCKBnx8x43V9Fg"/>
</div>
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="text-xl font-bold">Lunar Horizon</h4>
<p className="text-on-surface-variant text-sm">Titanium / Alpine White</p>
</div>
<span className="text-secondary font-bold">$340</span>
</div>
<div className="bg-surface-container-highest rounded-lg p-3 flex items-center justify-between mb-6">
<span className="text-xs font-semibold text-secondary">Expected: 4 Days</span>
<span className="material-symbols-outlined text-xs text-secondary" data-icon="hourglass_empty">hourglass_empty</span>
</div>
<button className="w-full py-3 rounded-full border border-outline-variant/30 text-on-surface font-semibold hover:bg-surface-bright transition-colors">
                        Manage Alert
                    </button>
</div>
{/* Empty State Suggestion / Upsell */}
<div className="bg-gradient-to-br from-surface-container-low to-surface-container-highest p-8 rounded-xl border border-dashed border-outline-variant/40 flex flex-col items-center justify-center text-center">
<div className="w-16 h-16 bg-surface-bright rounded-full flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-secondary text-3xl" data-icon="add_shopping_cart">add_shopping_cart</span>
</div>
<h4 className="text-lg font-bold mb-2">Discover More?</h4>
<p className="text-on-surface-variant text-sm mb-8">Can't wait? Browse similar in-stock essentials curated just for you.</p>
<button className="bg-surface-bright px-8 py-3 rounded-full text-on-surface font-bold hover:bg-surface-variant transition-colors border border-outline-variant/20">
                        Explore Collection
                    </button>
</div>
</div>
</div>
</main>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full h-24 bg-[#091328]/90 backdrop-blur-2xl z-50 rounded-t-[3rem] shadow-[0_-8px_40px_rgba(6,14,32,0.8)] flex justify-around items-center px-8 pb-4">
<div className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all cursor-pointer">
<span className="material-symbols-outlined mb-1" data-icon="auto_awesome">auto_awesome</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Curated</span>
</div>
<div className="flex flex-col items-center justify-center text-[#00e3fd] bg-[#1f2b49] rounded-full px-5 py-2 transition-all cursor-pointer">
<span className="material-symbols-outlined mb-1" data-icon="hourglass_empty">hourglass_empty</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Waitlist</span>
</div>
<div className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all cursor-pointer">
<span className="material-symbols-outlined mb-1" data-icon="local_shipping">local_shipping</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Orders</span>
</div>
<div className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all cursor-pointer">
<span className="material-symbols-outlined mb-1" data-icon="person">person</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Profile</span>
</div>
</nav>
    </>
  );
}
