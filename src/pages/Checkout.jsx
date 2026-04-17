import React from 'react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  return (
    <>
{/* Minimal Checkout Header (Suppressed main nav for focus) */}
<header className="w-full py-8 px-8 flex justify-center items-center surface-container-low z-50">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">GKEE</div>
</header>
<main className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
{/* Left Column: Forms */}
<div className="lg:col-span-7 space-y-16">
{/* Shipping Section */}
<section className="space-y-8">
<div className="flex items-center gap-4">
<span className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-bright text-secondary font-bold text-lg shadow-[0_0_20px_rgba(0,227,253,0.1)]">1</span>
<h2 className="font-headline text-3xl font-bold tracking-tight">Shipping Details</h2>
</div>
<div className="bg-surface-container-low p-8 rounded-xl space-y-6">
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{/* Input Field */}
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">First Name</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="Jane" type="text"/>
</div>
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">Last Name</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="Doe" type="text"/>
</div>
</div>
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">Street Address</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="123 Ethereal Way, Apt 4B" type="text"/>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group md:col-span-2">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">City</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="Neo-Tokyo" type="text"/>
</div>
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">Postal Code</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="10001" type="text"/>
</div>
</div>
</div>
</section>
{/* Payment Section */}
<section className="space-y-8">
<div className="flex items-center gap-4">
<span className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-bright text-secondary font-bold text-lg shadow-[0_0_20px_rgba(0,227,253,0.1)]">2</span>
<h2 className="font-headline text-3xl font-bold tracking-tight">Payment Method</h2>
</div>
<div className="space-y-4">
{/* Card Option (Active) */}
<label className="relative block cursor-pointer group">
<input checked="" className="peer sr-only" name="payment" type="radio"/>
<div className="bg-surface-container-low p-6 rounded-xl border border-transparent peer-checked:border-secondary/30 peer-checked:bg-surface-bright/50 transition-all">
<div className="flex items-center justify-between mb-6">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-secondary filled">credit_card</span>
<span className="font-bold text-lg">Credit / Debit Card</span>
</div>
<div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center">
<div className="w-3 h-3 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
</div>
</div>
{/* Card Form (Visible when active) */}
<div className="space-y-6 mt-4">
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">Card Number</label>
<div className="flex items-center">
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="0000 0000 0000 0000" type="text"/>
</div>
</div>
<div className="grid grid-cols-2 gap-6">
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">Expiry</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="MM/YY" type="text"/>
</div>
<div className="bg-surface-container-highest rounded-lg p-4 ghost-border-focus transition-all group">
<label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant group-focus-within:text-secondary transition-colors mb-1">CVC</label>
<input className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 p-0" placeholder="123" type="text"/>
</div>
</div>
</div>
</div>
</label>
{/* UPI Option */}
<label className="relative block cursor-pointer group">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="bg-surface-container-low p-6 rounded-xl border border-transparent peer-checked:border-secondary/30 peer-checked:bg-surface-bright/50 transition-all">
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface transition-colors peer-checked:text-secondary peer-checked:filled">qr_code_scanner</span>
<span className="font-bold text-lg">UPI / QR Code</span>
</div>
<div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center">
<div className="w-3 h-3 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
</div>
</div>
</div>
</label>
{/* Net Banking Option */}
<label className="relative block cursor-pointer group">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="bg-surface-container-low p-6 rounded-xl border border-transparent peer-checked:border-secondary/30 peer-checked:bg-surface-bright/50 transition-all">
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface transition-colors peer-checked:text-secondary peer-checked:filled">account_balance</span>
<span className="font-bold text-lg">Net Banking</span>
</div>
<div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center">
<div className="w-3 h-3 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
</div>
</div>
</div>
</label><label className="relative block cursor-pointer group">
<input className="peer sr-only" name="payment" type="radio"/>
<div className="bg-surface-container-low p-6 rounded-xl border border-transparent peer-checked:border-secondary/30 peer-checked:bg-surface-bright/50 transition-all">
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface transition-colors peer-checked:text-secondary peer-checked:filled">payments</span>
<span className="font-bold text-lg">Cash on Delivery</span>
</div>
<div className="w-6 h-6 rounded-full border-2 border-outline-variant peer-checked:border-secondary flex items-center justify-center">
<div className="w-3 h-3 rounded-full bg-secondary opacity-0 peer-checked:opacity-100 transition-opacity"></div>
</div>
</div>
</div>
</label>
</div>
</section>
</div>
{/* Right Column: Order Summary (Sticky Glass Card) */}
<div className="lg:col-span-5 relative">
<div className="sticky top-12 glass-panel p-8 rounded-xl space-y-8 shadow-[0_40px_80px_rgba(222,229,255,0.02)] border border-outline-variant/10">
<h3 className="font-headline text-2xl font-bold tracking-tight border-b border-surface-container-lowest/50 pb-6">Order Summary</h3>
{/* Items List */}
<div className="space-y-6">
{/* Item 1 */}
<div className="flex items-start gap-4">
<div className="w-20 h-24 rounded-lg bg-surface-container-highest overflow-hidden flex-shrink-0 relative">
<img alt="Product thumbnail" className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" data-alt="vibrant red premium sneaker floating in dark moody lighting with neon cyan accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwmoSOHW7XMR2OvawJRqst3yjmOXu04dQQtCXZWQ4LJLQb7KiaRl20rSbTegvUe9Qf9tquYILXAOlXNQtfNZblzsOycJdmqqe1lbpDj4DG4O2_O8KzhUF1Wo2dP4w04hdrKyWifpldtGKy0UwRg2WyRK7U2aGAcm_ctUDi3BQ69alPJqPL47LGx8-6qZlSiWYB8Qa01KmyTM-VEdb65LyX8uW2a-OpzRE1KRYZedyf2lw_ZBr5Knh4v_sTm4lUzQiS0686Rf_469o0"/>
</div>
<div className="flex-grow">
<h4 className="font-bold text-lg leading-tight mb-1">Quantum Strides</h4>
<p className="text-sm text-on-surface-variant mb-2">Size: 10 | Color: Obsidian</p>
<p className="font-bold text-primary-dim">$245.00</p>
</div>
</div>
{/* Gap via subtle tone shift, no line */}
<div className="h-4 bg-surface-container-lowest/20 rounded-full mx-4"></div>
{/* Item 2 */}
<div className="flex items-start gap-4">
<div className="w-20 h-24 rounded-lg bg-surface-container-highest overflow-hidden flex-shrink-0 relative">
<img alt="Product thumbnail" className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" data-alt="minimalist smart watch with black band on a dark sleek pedestal with soft rim lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp_Vf_Z_1r-c7mMHw-GborHSH4AxKbWTA3pk44zWubaA66j9vWpT6_sP23lK2EoEdsjZYaMtwldeXTqtVfu8lHowbMS9XH7YCoq_bI6h8EfEoOQ66Qf_-nIsU4wORZFtrs7irkK8DngX6aXxiZFaKDzHPUlF9aOFGUe8rPKDpJv5EcOSpWGetSFXDI1y862-PJK4xpPTbHtR08dVZ_6Kl8oUneaFL9Hrvnf8HnAF_xvPM8ulwkytetsIC-s32BoQSKuf-e7AY8-IOO"/>
</div>
<div className="flex-grow">
<h4 className="font-bold text-lg leading-tight mb-1">Aura Watch</h4>
<p className="text-sm text-on-surface-variant mb-2">Titanium Edition</p>
<p className="font-bold text-primary-dim">$399.00</p>
</div>
</div>
</div>
{/* Totals */}
<div className="bg-surface-container-highest/50 rounded-xl p-6 space-y-4">
<div className="flex justify-between text-on-surface-variant">
<span>Subtotal</span>
<span>$644.00</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>Shipping</span>
<span className="text-secondary">Free Express</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>Taxes</span>
<span>$54.74</span>
</div>
<div className="pt-4 mt-2 flex justify-between items-end border-t border-surface-container-lowest/50">
<span className="text-lg font-bold">Total</span>
<span className="text-3xl font-black text-white tracking-tighter">$698.74</span>
</div>
</div>
{/* Primary CTA */}
<button className="w-full py-5 rounded-full bg-gradient-to-r from-primary-dim to-secondary text-surface font-bold text-lg tracking-wide hover:shadow-[0_0_30px_rgba(0,227,253,0.3)] transition-all duration-300 relative overflow-hidden group">
<span className="relative z-10 flex items-center justify-center gap-2">
                        Place Secure Order
                        <span className="material-symbols-outlined">lock</span>
</span>
</button>
<p className="text-center text-xs text-on-surface-variant/60 flex items-center justify-center gap-1 mt-4">
<span className="material-symbols-outlined" style={{ "fontSize": "14px" }}>verified_user</span>
                    256-bit Encryption
                </p>
</div>
</div>
</main>
{/* Footer Component Generated from JSON */}
<footer className="w-full pt-12 pb-8 mt-24 bg-surface" style={{ "borderTop": "1px solid rgba(255,255,255,0.05)" }}>
<div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
<div className="col-span-1 md:col-span-4 flex justify-between items-center flex-col md:flex-row gap-6 mb-8">
<div className="text-lg font-bold text-white tracking-tight">GKEE</div>
<div className="text-sm leading-relaxed text-slate-400">© 2024 GKEE – Trusted Shopping Experience</div>
</div>
<div className="col-span-1 md:col-span-4 flex justify-center gap-8 text-sm leading-relaxed text-slate-400">
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Privacy Policy</Link>
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Terms of Service</Link>
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Shipping Info</Link>
<Link className="text-slate-500 hover:text-white transition-colors" to="#">Contact Support</Link>
</div>
</div>
</footer>
    </>
  );
}
