import React from 'react';
import { Link } from 'react-router-dom';

export default function Tracking() {
  return (
    <>
{/* TopNavBar */}
<header className="fixed top-0 w-full z-50 bg-[#060e20]/80 backdrop-blur-xl">
<div className="flex justify-between items-center px-6 h-20 w-full max-w-screen-2xl mx-auto">
<div className="flex items-center gap-4">
<span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-[#834fff] to-[#00e3fd] bg-clip-text text-transparent font-headline">GKEE</span>
</div>
<nav className="hidden md:flex items-center space-x-8 text-sm font-['Inter'] tracking-tight">
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Curated</Link>
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Waitlist</Link>
<Link className="text-[#00e3fd] font-bold" to="#">Orders</Link>
<Link className="text-[#dee5ff]/70 hover:text-[#00e3fd] transition-colors duration-300" to="#">Profile</Link>
</nav>
<div className="flex items-center gap-4">
<button className="active:scale-95 transition-transform text-[#dee5ff]/70 hover:text-[#00e3fd]">
<span className="material-symbols-outlined">notifications</span>
</button>
<button className="active:scale-95 transition-transform text-[#dee5ff]/70 hover:text-[#00e3fd]">
<span className="material-symbols-outlined">shopping_bag</span>
</button>
</div>
</div>
</header>
<main className="pt-24 pb-32 px-4 md:px-8 max-w-screen-2xl mx-auto">
{/* Header Section */}
<section className="mb-12">
<h1 className="text-4xl md:text-5xl font-black tracking-tighter text-on-surface font-headline mb-2">Track Your Order</h1>
<p className="text-secondary font-medium tracking-wide text-sm opacity-80">GKEE – TRUSTED SHOPPING EXPERIENCE</p>
</section>
{/* Bento Grid Layout */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
{/* Map Section (Asymmetric Large Block) */}
<div className="lg:col-span-8 overflow-hidden rounded-xl bg-surface-container-low shadow-2xl relative min-h-[450px]">
<img className="w-full h-full object-cover opacity-60" data-alt="stylized futuristic dark mode digital map with neon cyan route lines glowing between two points in a city grid" data-location="San Francisco" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBee4dpHdX2O-LJUSkhyxxfBVlny0dpY2Dx2LbSrxPJWBAtCpWzrM-NfO2eH0EiBhfRQjs_1TWJAW41hNN5NrbmAtQxNs5TWoB_O-I-WOVkcaF7LFW_TNysDCylcualaywkSnhKUf8l3ylY8VJWsnz-LkaXu7W61qV3VQLE1iFG76L7-r5sCfKePkEaTlHbts-m5Q5lqjX_Yy-S-znJ2Gf1McrGt8sMieoLfc7mnrMwHaSo3-mw2eb2zPriTyhoPSvkrn0tOf065TSz"/>
{/* Floating Map Overlay Info */}
<div className="absolute top-6 left-6 right-6 flex flex-col md:flex-row justify-between gap-4 pointer-events-none">
<div className="bg-surface-bright/80 backdrop-blur-md p-4 rounded-lg pointer-events-auto shadow-lg border border-outline-variant/20">
<p className="text-[10px] uppercase tracking-[0.05em] text-on-surface-variant mb-1 font-label">ESTIMATED ARRIVAL</p>
<p className="text-2xl font-black text-secondary">14:45 PM</p>
<p className="text-xs text-on-surface/60">Arriving in approx. 12 mins</p>
</div>
<div className="bg-surface-bright/80 backdrop-blur-md p-4 rounded-lg pointer-events-auto shadow-lg border border-outline-variant/20 flex items-center gap-4">
<div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary">
<img className="w-full h-full object-cover" data-alt="portrait of a friendly professional delivery partner wearing a modern navy uniform and smiling softly" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ45u_FUhO64_mUvP1n7-8dfFO64rcZFDl9bw4JLR1dTS0pfy34jeC2Gb__llQf1y6gMNgR5dx1ddNYncTyBjRWz2cK6tLIo5LsCdBaIKEAQi9xZq6h-CSdUet7eFEdPMvgo0tGwQxnuo7BFx5ZqPzPGQz-dxhLAVcZpWaCklCgd_2pejmHBYPIeyP6pscsltW8B2qGRAnJVPe_Vc6sKBq3NISmRFUV0lntWASxlYCLq9voMeQ7WkOV6PI0Rg0o41GlenBuuc8E8bB"/>
</div>
<div>
<p className="text-[10px] uppercase tracking-[0.05em] text-on-surface-variant font-label">DELIVERY PARTNER</p>
<p className="text-sm font-bold text-on-surface">Marcus Vance</p>
<div className="flex items-center gap-1 text-secondary">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="text-xs font-bold">4.9</span>
</div>
</div>
</div>
</div>
{/* Custom Map Markers */}
<div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
<div className="relative">
<div className="absolute -inset-4 bg-secondary/20 rounded-full blur-xl"></div>
<div className="relative bg-secondary text-on-secondary p-2 rounded-full shadow-lg shadow-secondary/30">
<span className="material-symbols-outlined">local_shipping</span>
</div>
</div>
</div>
</div>
{/* Status Timeline Section */}
<div className="lg:col-span-4 flex flex-col gap-6">
<div className="bg-surface-container-high rounded-xl p-8 shadow-xl border border-outline-variant/10 flex-grow">
<div className="flex items-center justify-between mb-8">
<h2 className="text-lg font-bold font-headline">Order Status</h2>
<span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-wider">LIVE UPDATES</span>
</div>
<div className="space-y-0">
{/* Step 1: Completed */}
<div className="flex gap-4 group">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary z-10">
<span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
</div>
<div className="w-0.5 h-12 bg-secondary/30"></div>
</div>
<div className="pt-1">
<p className="text-sm font-bold text-on-surface">Ordered</p>
<p className="text-xs text-on-surface-variant">Confirmed on Oct 12, 10:30 AM</p>
</div>
</div>
{/* Step 2: Completed */}
<div className="flex gap-4 group">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary z-10">
<span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
</div>
<div className="w-0.5 h-12 bg-secondary/30"></div>
</div>
<div className="pt-1">
<p className="text-sm font-bold text-on-surface">Shipped</p>
<p className="text-xs text-on-surface-variant">Processed at Regional Hub</p>
</div>
</div>
{/* Step 3: Active */}
<div className="flex gap-4 group">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary z-10 ring-4 ring-primary/20">
<span className="material-symbols-outlined text-sm">local_shipping</span>
</div>
<div className="w-0.5 h-12 bg-outline-variant/30"></div>
</div>
<div className="pt-1">
<p className="text-sm font-bold text-secondary">Out for Delivery</p>
<p className="text-xs text-on-surface-variant">Expected by 2:45 PM today</p>
</div>
</div>
{/* Step 4: Pending */}
<div className="flex gap-4 group">
<div className="flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center text-on-surface-variant z-10">
<span className="material-symbols-outlined text-sm">inventory_2</span>
</div>
</div>
<div className="pt-1">
<p className="text-sm font-bold text-on-surface-variant">Delivered</p>
<p className="text-xs text-on-surface-variant/40">Estimated Oct 14</p>
</div>
</div>
</div>
</div>
{/* Action Card */}
<div className="bg-gradient-to-br from-primary-dim to-secondary p-6 rounded-xl shadow-lg relative overflow-hidden group">
<div className="absolute -right-4 -bottom-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-0 duration-500">
<span className="material-symbols-outlined text-[120px]">support_agent</span>
</div>
<p className="text-on-primary font-bold text-lg mb-1">Need Help?</p>
<p className="text-on-primary/80 text-xs mb-4 max-w-[200px]">Our curators are available 24/7 to assist with your delivery.</p>
<button className="bg-surface text-on-surface px-6 py-2 rounded-full text-xs font-bold tracking-tight active:scale-95 transition-all shadow-xl">Contact Curator</button>
</div>
</div>
</div>
{/* Order Summary Glass Card */}
<section className="mt-8">
<div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className="flex items-start gap-4">
<div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest">
<img className="w-full h-full object-cover" data-alt="vibrant red athletic sneaker with sleek aerodynamic design floating against a dark minimalist background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChqUfGUOsaI6lo97CULa0e7QQqI7bJje8aN_HJkJNbx8FNOCwQc1Jw7srLTQT6CzpbTIeg3jTbDhCm0YAXpnjEOoHlk-3TAAIZ0Wj5jucQkOpRenAs8dTDdu8Ij_IUAFlcM1U5eqWyGdUrlUZjgjcAP6UdGSwLTIvMnV9M6QaNaXJUnaAfyz6bvub7_H-ikwkSs3r6Kpe35MM8ES3cLiDBWqt5wWeouC3vGsVCGTYXD1pF_aKPdTN_8GwUJreCWVtjuPz3tOpOvRVK"/>
</div>
<div>
<p className="text-[10px] uppercase tracking-widest text-secondary font-label mb-1">ITEM 01</p>
<h3 className="text-sm font-bold leading-tight">Neon Velocity Runners</h3>
<p className="text-xs text-on-surface-variant mt-1">Size: 42 • Qty: 1</p>
</div>
</div>
<div className="flex flex-col justify-center">
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label mb-2">SHIPPING ADDRESS</p>
<p className="text-sm leading-relaxed text-on-surface/80">
                            2412 Ethereal Avenue<br/>
                            Skyloft District, SF 94102
                        </p>
</div>
<div className="flex flex-col justify-center md:items-end">
<p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label mb-2">ORDER ID</p>
<p className="text-lg font-black font-headline text-on-surface">#GK-8829410</p>
<p className="text-xs text-secondary mt-1">Receipt sent to email</p>
</div>
</div>
</div>
</section>
</main>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden fixed bottom-0 left-0 w-full h-24 bg-[#091328]/90 backdrop-blur-2xl flex justify-around items-center px-8 pb-4 z-50 rounded-t-[3rem] shadow-[0_-8px_40px_rgba(6,14,32,0.8)]">
<button className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all">
<span className="material-symbols-outlined">auto_awesome</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Curated</span>
</button>
<button className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all">
<span className="material-symbols-outlined">hourglass_empty</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Waitlist</span>
</button>
<button className="flex flex-col items-center justify-center text-[#00e3fd] bg-[#1f2b49] rounded-full px-5 py-2">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>local_shipping</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Orders</span>
</button>
<button className="flex flex-col items-center justify-center text-[#dee5ff]/50 px-5 py-2 hover:text-[#834fff] transition-all">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] uppercase tracking-[0.05em] font-medium">Profile</span>
</button>
</nav>
    </>
  );
}
