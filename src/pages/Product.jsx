import React from 'react';
import { Link } from 'react-router-dom';

export default function Product() {
  return (
    <>
{/* Top Navigation (Web) */}
<nav className="hidden md:flex justify-between items-center px-8 h-20 w-full fixed top-0 z-50 bg-slate-950/40 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
<div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">GKEE</div>
<div className="flex items-center gap-8 text-slate-300">
<Link className="text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1 font-['Inter'] tracking-tight" to="/home">Shop</Link>
<Link className="hover:text-white transition-colors hover:bg-white/5 duration-300 font-['Inter'] tracking-tight" to="/categories">Categories</Link>
<Link className="hover:text-white transition-colors hover:bg-white/5 duration-300 font-['Inter'] tracking-tight" to="/product">Featured</Link>
</div>
<div className="flex items-center gap-4 text-violet-500 dark:text-violet-400">
<button className="hover:bg-white/5 p-2 rounded-full transition-all duration-300 hover:scale-95"><span className="material-symbols-outlined">language</span></button>
<button className="hover:bg-white/5 p-2 rounded-full transition-all duration-300 hover:scale-95"><span className="material-symbols-outlined">dark_mode</span></button>
</div>
</nav>
{/* Main Content */}
<main className="pt-8 md:pt-28 px-4 md:px-12 max-w-[1600px] mx-auto">
{/* Product Hero Section */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
{/* Left: Image Gallery */}
<div className="space-y-6">
{/* Main Image */}
<div className="relative aspect-square md:aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low p-4 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] group">
<img alt="Premium wireless headphones" className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700 ease-in-out mix-blend-luminosity hover:mix-blend-normal" data-alt="Sleek modern wireless headphones hovering in soft moody lighting with ethereal glow, high-end tech photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1AWtzWA0wPM1XQoe1J9faQRnD5me5U8CgvByapGx6YeusUkL0PgpOpbBpzyfN_Hdsb1A7SDLk8i9fT7_ep4S-68hmJHCJUthNLM9oYu1-p1oAYsF4X6ljI0WJd0Ws4ieViE4Y45nmxLQHUsZ4zJpy6J385GsjDTmQbbM23oWQCaA5HNMRG0ZgeqA4ML684U_VAqqRb9P-u_EAxSnl1ZIspUPABgfpzHMKImCF8uoDzWtI4X6gFbkp7XNE9-v-AJ4RMSOYyMVJoKQQ"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 via-transparent to-transparent pointer-events-none"></div>
<div className="absolute top-6 left-6 flex flex-col gap-2">
<span className="bg-surface-bright/80 backdrop-blur-md text-secondary text-xs tracking-[0.05em] uppercase font-bold py-1.5 px-3 rounded-full flex items-center gap-1 w-max shadow-[0_0_20px_rgba(0,227,253,0.15)]">
<span className="material-symbols-outlined text-[14px]">bolt</span> New Release
                        </span>
</div>
<div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-surface-variant/40 backdrop-blur-xl px-4 py-2 rounded-full border border-outline-variant/20">
<span className="material-symbols-outlined text-secondary text-sm">zoom_in</span>
<span className="text-sm font-medium text-on-surface">Hover to Zoom</span>
</div>
</div>
{/* Thumbnails */}
<div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
<button className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-surface-container-low border-2 border-secondary p-1">
<img className="w-full h-full object-cover rounded-md mix-blend-luminosity" data-alt="Headphones front view, soft moody lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCL9lX8YaqbLNIS9nz8ewN53cUfbb-LGogbu-Ir3R4zee1mXIgLnLoJBSroHpk_l8S5iTp1bZpfwbcfGkxP2vODDlno7XddepDMPWtdOb9sr_3098BOyFiII1smZ65DrlSVTD4x8W_BagqyypF0mV0nkSDiGM_2e5NDSflyj2t-6NmnobwyNrgKivxQgucI_Wkw8MsclxZaVCj2N4pt0SVwmgBdJ9SnCseL-7lTLDdvh3bTNMnsMwLGocghmSeRTSIpadqkQnMBcD59"/>
</button>
<button className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant/20 p-1 opacity-60 hover:opacity-100 transition-opacity">
<img className="w-full h-full object-cover rounded-md mix-blend-luminosity" data-alt="Headphones side profile, sleek design details" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy56hlp7EwELDcR2ZVtzTA50z_1q_CyMzGjP-gMsUABsRIPAReEeW7oorh8B83pw-0Upt6byWQ1vfMIU6eAACBwrqGD1qpyTdoLds7V89624-KseE99wK3lf2p67hGuY6qpWaJC1nvK8JkJKWCyO5oD8O1HxZ9PIwpPpRvH0VD03mXIvHM3QQh90RdVB3xmbJTa5GKQPFEcNj9z287xY0qGdhK6bZgdnleRQHrI5UAYQpdPT_qknvjYZbt_M4iADF8uRJcBas41GVl"/>
</button>
<button className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-surface-container-lowest border border-outline-variant/20 p-1 opacity-60 hover:opacity-100 transition-opacity">
<img className="w-full h-full object-cover rounded-md mix-blend-luminosity" data-alt="Headphones close up on earcups, premium texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3lNGnU0AuHYKaTeeuSmeReUZbShUVCElBcEkIkG6XGbCKHSZlr23TZl_JxwUntAChCusdoSCgPgBmJwSJZJAPSStqIoQhI8W566HHPIadLOFpF_iYdL3U3cmHGufoE_dsWyAf6xYK2rBRJOLGsvt3UzmOxJZQEHCQb9Eh4PHZbWP1xReWHGd5tzTkNwGDuy-8PFzr3YCP4HFP65VKsRG0uJdYKGbOpRiyAX2fcG_v0X3E-lX1oIKtOE_ww5XARcBI8EyEe4OtFRR4"/>
</button>
</div>
</div>
{/* Right: Product Info */}
<div className="flex flex-col justify-center lg:py-12 space-y-8">
<div className="space-y-4">
<div className="flex justify-between items-start">
<div>
<p className="text-sm font-label uppercase tracking-[0.05em] text-primary mb-2">Acoustic Series</p>
<h1 className="text-4xl md:text-[3.5rem] leading-[1.1] font-headline font-bold tracking-tight text-on-surface">Ethereal Over-Ear Audio</h1>
</div>
<button className="p-3 bg-surface-container-high rounded-full hover:bg-surface-bright transition-colors text-surface-tint hover:text-tertiary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
</button>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center gap-1 text-secondary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-outline-variant">star_half</span>
</div>
<span className="text-sm text-on-surface-variant">4.8 (124 Reviews)</span>
</div>
<div className="text-[2rem] font-medium text-secondary">
                        $349.00
                    </div>
</div>
<p className="text-base font-body text-on-surface-variant leading-relaxed max-w-2xl">
                    Experience sound as it was meant to be heard. The Ethereal Over-Ear features active noise cancellation, aerospace-grade aluminum construction, and a custom acoustic architecture that delivers unparalleled clarity and depth to every track.
                </p>
{/* Color Selection */}
<div className="space-y-3">
<span className="text-xs font-label uppercase tracking-[0.05em] text-on-surface">Select Finish: <span className="text-secondary ml-1">Midnight Void</span></span>
<div className="flex gap-4">
<button className="w-12 h-12 rounded-full bg-surface-dim border-2 border-secondary ring-2 ring-background p-1"></button>
<button className="w-12 h-12 rounded-full bg-slate-300 border border-outline-variant/30 p-1 opacity-70 hover:opacity-100"></button>
<button className="w-12 h-12 rounded-full bg-primary-container border border-outline-variant/30 p-1 opacity-70 hover:opacity-100"></button>
</div>
</div>
{/* Actions */}
<div className="flex flex-col sm:flex-row gap-4 pt-4">
<button className="flex-1 bg-gradient-to-r from-primary-dim to-secondary text-surface-dim font-bold py-4 px-8 rounded-full hover:shadow-[0_0_20px_rgba(0,227,253,0.3)] transition-all duration-300 flex justify-center items-center gap-2">
<span className="material-symbols-outlined">shopping_bag</span>
                        Add to Cart
                    </button>
<button className="flex-1 bg-surface-variant/40 backdrop-blur-md border border-outline-variant/20 text-on-surface font-medium py-4 px-8 rounded-full hover:bg-surface-bright transition-all duration-300">
                        Buy Now
                    </button>
</div>
{/* Delivery Info */}
<div className="bg-surface-container-low rounded-lg p-6 flex items-start gap-4 border border-outline-variant/10">
<span className="material-symbols-outlined text-primary text-2xl mt-1">local_shipping</span>
<div>
<h4 className="font-medium text-on-surface mb-1">Free Expedited Delivery</h4>
<p className="text-sm text-on-surface-variant">Order within <span className="text-secondary">2h 45m</span> for delivery to <b>New York</b> by Thursday, Oct 24.</p>
</div>
</div>
</div>
</div>
{/* Related Products (Bento Style) */}
<div className="mt-32 mb-16">
<h3 className="text-2xl font-headline font-medium mb-8 text-on-surface border-b border-surface-container-low pb-4 inline-block">Curated For You</h3>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/* Card 1 */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden group hover:bg-surface-container-low transition-colors duration-300 border border-outline-variant/10 p-4">
<div className="aspect-square bg-surface-container-low rounded-lg mb-4 overflow-hidden relative">
<img className="w-full h-full object-cover mix-blend-luminosity group-hover:scale-105 transition-transform duration-500" data-alt="Minimalist smart watch on dark background, sleek tech" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8l2RjQGIq1HBMtD8en3j_oXaaPlBJ_nKYIfTLYZVRXtzd3jarz_GQWfaqI-qEZoSF1AIlvUIS4KF6dFxzEAoEvn5CzkiUqcxf7R9xUwlKxD6dus9ZIgRBAiGD0pi_O6G54DIDiQIrudUz4pfoRbhtyyRIbVq2KTeF3KvXNM67e1FL39e3le8NWVafnePq1k6toR9u0tyhb_pVGk34tnzWw6DcietHHe0OnCDQC7nflqvgBNrVYqt9VoUVIFmpVcd82CqTOCdSvbgl"/>
<button className="absolute bottom-4 right-4 bg-surface-bright/80 backdrop-blur p-2 rounded-full text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">add</span>
</button>
</div>
<p className="text-xs font-label uppercase text-on-surface-variant tracking-wider mb-1">Wearables</p>
<h4 className="font-medium text-on-surface">Chrono Smartwatch</h4>
<p className="text-secondary mt-2">$299.00</p>
</div>
{/* Card 2 */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden group hover:bg-surface-container-low transition-colors duration-300 border border-outline-variant/10 p-4">
<div className="aspect-square bg-surface-container-low rounded-lg mb-4 overflow-hidden relative">
<img className="w-full h-full object-cover mix-blend-luminosity group-hover:scale-105 transition-transform duration-500" data-alt="Sleek portable bluetooth speaker, modern design, dark studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGdLCEaaB3OfOOJk_0x1J1C4qANKLPhE3kk0hGxUA6BCMsg9JCctbk5GxJMj5pMaoCzaeMfDeJKSvspIJQK9Al0QDtSS2gp47ABFJAYq2cUEw4KxyJIQO8KE-vP01EKbIGlLB287g6mAXh-5O3e-6q5wmA_slJFl2qdjeb5_pdWM1at1GsaVBl_ptgoBb2jGY1VWdmobJTs75-8ftlQPxKOf3gMcp19kxazODJtftXoF3RPyOpDeBoXQ_UskUucZlmuOcJORWaUyHE"/>
<button className="absolute bottom-4 right-4 bg-surface-bright/80 backdrop-blur p-2 rounded-full text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">add</span>
</button>
</div>
<p className="text-xs font-label uppercase text-on-surface-variant tracking-wider mb-1">Audio</p>
<h4 className="font-medium text-on-surface">Acoustic Core Speaker</h4>
<p className="text-secondary mt-2">$149.00</p>
</div>
{/* Card 3 */}
<div className="bg-surface-container-lowest rounded-xl overflow-hidden group hover:bg-surface-container-low transition-colors duration-300 border border-outline-variant/10 p-4">
<div className="aspect-square bg-surface-container-low rounded-lg mb-4 overflow-hidden relative">
<img className="w-full h-full object-cover mix-blend-luminosity group-hover:scale-105 transition-transform duration-500" data-alt="Minimalist mechanical keyboard on dark desk setup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAdFBdXCVN-q3_6NauWUkSrybzGknFAU5PF7djFinQwi2y_-ccxENxABEnSKOpcq1UQ3uwzApUswZZp5CXUi9sDyN21sHTpvgJxg64cxPBhg8GlVGAZ9st1SzJXEHzITJbYT3ULMPA-314PheQGOsyTtHymGSu-prJVhiosQfLRFQUN_yG2GjwNH14WQKTQwETU_0Eqzn6QlQ96cqxN3hTO8vYwXH7Mm1HJNDbZ8HXzFEIhMNwnoYLVH9rXbqy0NlrNPbxbKjtYsnf"/>
<button className="absolute bottom-4 right-4 bg-surface-bright/80 backdrop-blur p-2 rounded-full text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-[20px]">add</span>
</button>
</div>
<p className="text-xs font-label uppercase text-on-surface-variant tracking-wider mb-1">Accessories</p>
<h4 className="font-medium text-on-surface">Tactile Keyboard</h4>
<p className="text-secondary mt-2">$189.00</p>
</div>
</div>
</div>
</main>
{/* Bottom Navigation (Mobile) - Suppressed on Product Details (Task focused) but included here as per general rules if considered a primary tab, however, product details is usually a sub-page. Keeping it hidden to prioritize content canvas as per "The Destination Rule" for task-focused pages, but adding the HTML for completeness of the component set requested. */}
<nav className="md:hidden fixed bottom-0 w-full z-50 rounded-t-[3rem] bg-slate-950/80 backdrop-blur-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.3)] fixed bottom-0 left-0 w-full flex justify-around items-center px-6 pb-6 pt-2">
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/home">
<span className="material-symbols-outlined mb-1 text-[20px]">home</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Home</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/categories">
<span className="material-symbols-outlined mb-1 text-[20px]">search</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Search</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/cart">
<span className="material-symbols-outlined mb-1 text-[20px]">shopping_cart</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Cart</span>
</Link>
<Link className="flex flex-col items-center justify-center text-slate-400 p-3 hover:text-cyan-300 transition-all" to="/chatbot">
<span className="material-symbols-outlined mb-1 text-[20px]">person</span>
<span className="text-[10px] uppercase tracking-widest font-bold">Profile</span>
</Link>
</nav>
    </>
  );
}
