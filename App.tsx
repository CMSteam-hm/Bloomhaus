
import React, { useState, useMemo } from 'react';
import { ShoppingBag, X, Instagram, MessageCircle, Mail, Sparkles, Send, Menu, ChevronRight, Filter, ChevronDown, Quote, History, Feather, BookOpen, Clock } from 'lucide-react';
import { PRODUCTS, BRAND_INFO } from './constants';
import { Product, CartItem, QuoteFormData, Category } from './types';
import { getScentRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');

  // Quote Form State
  const [formData, setFormData] = useState<QuoteFormData>({
    name: "",
    email: "",
    whatsapp: "",
    notes: ""
  });

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleAiAsk = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const recommendation = await getScentRecommendation(aiInput);
    setAiResponse(recommendation || "Our discovery set is a great start!");
    setIsAiLoading(false);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    const cartSummary = cart.map(item => `${item.name} (${item.quantity}x)`).join(", ");
    const message = `*Bloomhaus Perfumery Quote Request*%0A%0A*Customer:* ${formData.name}%0A*Contact:* ${formData.whatsapp}%0A*Cart:* ${cartSummary}%0A*Total Est:* ₦${cartTotal.toLocaleString()}%0A*Notes:* ${formData.notes || "None"}%0A%0A_Sent from Bloomhaus Web Quote System_`;
    
    const whatsappUrl = `https://wa.me/2348062760572?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const scrollToShop = () => {
    setIsCartOpen(false);
    const shopElement = document.getElementById('shop');
    if (shopElement) {
      shopElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-4 z-50 bg-[#2D2D2D] text-white px-6 py-3 rounded-full shadow-xl animate-bounce flex items-center gap-2">
          <Sparkles size={16} /> Added to your selection
        </div>
      )}

      {/* Navbar */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-md z-40 border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Menu className="md:hidden cursor-pointer" />
            <h1 className="text-2xl font-bold tracking-tight text-[#2D2D2D] flex flex-col leading-none">
              BLOOMHAUS
              <span className="text-[10px] tracking-[0.3em] font-light text-neutral-500 uppercase mt-1">Perfumery</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-neutral-600">
            <a href="#shop" className="hover:text-black transition-colors">Collection</a>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 bg-[#F5F5F0] rounded-full hover:bg-[#E8DCC4] transition-all duration-300"
          >
            <ShoppingBag size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#2D2D2D] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-[#F5F5F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-block px-3 py-1 bg-white rounded-full text-[10px] font-bold tracking-widest uppercase text-neutral-400">
              Bloomhaus Signature
            </div>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Scents that leave a <span className="italic serif text-[#B5A18B]">quiet</span> impression.
            </h2>
            <p className="text-lg md:text-xl text-neutral-600 max-w-xl leading-relaxed">
              Alcohol-based perfumes and undiluted oils crafted for your personal aura. 
              Soft, long-lasting, and beautifully yourself.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a href="#shop" className="bg-[#2D2D2D] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all flex items-center gap-2 group">
                Browse Collection <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => setIsAiModalOpen(true)}
                className="bg-white border border-[#2D2D2D] text-[#2D2D2D] px-8 py-4 rounded-full font-medium hover:bg-[#FAF9F6] transition-all flex items-center gap-2"
              >
                <Sparkles size={18} /> Scent Finder AI
              </button>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#E8DCC4] rounded-full blur-[100px] opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1000" 
              alt="Fragrance bottle" 
              className="relative z-10 w-full max-w-md mx-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#F5F5F0] rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="text-[#B5A18B]" />
              </div>
              <h3 className="text-xl font-bold">Personalized Focus</h3>
              <p className="text-neutral-500">Scents that resonate with your unique energy rather than chasing trends.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#F5F5F0] rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="text-[#B5A18B]" />
              </div>
              <h3 className="text-xl font-bold">Premium Quality</h3>
              <p className="text-neutral-500">Choice of high-grade alcohol-based sprays and concentrated oils.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-[#F5F5F0] rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="text-[#B5A18B]" />
              </div>
              <h3 className="text-xl font-bold">Direct To Admin</h3>
              <p className="text-neutral-500">Personal quote requests directly to our fragrance experts.</p>
            </div>
          </div>
        </section>

        {/* Product Grid Section */}
        <section id="shop" className="py-20 max-w-7xl mx-auto px-4 scroll-mt-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
            <div className="flex-grow">
              <h2 className="text-4xl font-bold mb-4">Our Curated Scents</h2>
              <p className="text-neutral-500 max-w-md">Each bottle is hand-poured and inspected by Nwajagu, Awele Chiagozikam.</p>
            </div>
            <div className="relative group w-full md:w-auto">
              <div className="flex items-center gap-3 mb-2 text-[10px] font-bold tracking-widest uppercase text-neutral-400">
                <Filter size={12} /> Filter by Category
              </div>
              <div className="relative">
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="appearance-none bg-[#FAF9F6] border border-neutral-200 text-sm font-medium py-3 pl-5 pr-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E8DCC4] transition-all cursor-pointer w-full md:min-w-[240px]"
                >
                  <option value="All">All Scents</option>
                  {Object.values(Category).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400" size={16} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 transition-all duration-500 min-h-[400px]">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="group bg-white border border-neutral-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col animate-fade-in">
                  <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm text-black py-3 rounded-xl font-medium translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-white shadow-lg"
                    >
                      Add to Quote <ShoppingBag size={18} />
                    </button>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-neutral-600">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-4 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold group-hover:text-[#B5A18B] transition-colors">{product.name}</h3>
                        <span className="text-md font-medium text-neutral-800">₦{product.price.toLocaleString()}</span>
                      </div>
                      <p className="text-neutral-500 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.notes.map(note => (
                          <span key={note} className="text-[10px] text-neutral-400 border border-neutral-100 px-2 py-0.5 rounded-full">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center space-y-4">
                <p className="text-neutral-400 italic">No scents found in this category.</p>
                <button onClick={() => setSelectedCategory('All')} className="text-sm border-b border-black font-bold uppercase tracking-widest">Show All Scents</button>
              </div>
            )}
          </div>
        </section>

        {/* Detailed Philosophy Page Section */}
        <section id="philosophy" className="py-24 bg-[#2D2D2D] text-white overflow-hidden relative scroll-mt-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#B5A18B] rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            {/* Header */}
            <div className="text-center mb-24 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-[#B5A18B] text-xs font-bold tracking-widest uppercase">
                <Feather size={14} /> Our Soul & Story
              </div>
              <h2 className="text-5xl md:text-7xl font-bold serif leading-tight">The Art of <span className="text-[#B5A18B] italic">Linger</span></h2>
              <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed font-light">
                Bloomhaus Perfumery is more than a brand; it’s a commitment to the art of quiet presence. We believe fragrance shouldn't shout—it should whisper.
              </p>
            </div>

            {/* History Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
              <div className="space-y-10 order-2 lg:order-1">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#B5A18B]">
                    <Clock size={20} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Chronicles of Scent</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold serif tracking-wide leading-snug">Through the Smoke: <br/>A 4,000 Year Journey</h3>
                </div>
                
                <div className="space-y-8">
                  <div className="flex gap-6 group">
                    <div className="w-12 h-12 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#B5A18B] transition-colors">
                      <span className="text-xs font-bold text-[#B5A18B]">01</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2 serif">The Sacred Origins</h4>
                      <p className="text-neutral-400 leading-relaxed font-light text-sm">
                        Perfumery was born in Ancient Mesopotamia and Egypt as <span className="italic text-white">per fumum</span> ("through smoke"). Resins like myrrh and frankincense were burned to carry prayers to the heavens, marking the first time humans captured the ephemeral.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-12 h-12 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#B5A18B] transition-colors">
                      <span className="text-xs font-bold text-[#B5A18B]">02</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2 serif">The Alchemy of Alcohol</h4>
                      <p className="text-neutral-400 leading-relaxed font-light text-sm">
                        In the 14th century, the first alcohol-based scent—"Hungary Water"—was created. This shifted fragrance from heavy, medicinal oils to light, volatile sprays, allowing scents to radiate and dance in the air for the first time.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-12 h-12 flex-shrink-0 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#B5A18B] transition-colors">
                      <span className="text-xs font-bold text-[#B5A18B]">03</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2 serif">The Modern Signature</h4>
                      <p className="text-neutral-400 leading-relaxed font-light text-sm">
                        Today at Bloomhaus, we bridge these two worlds. We offer undiluted perfume oils for skin-close intimacy and alcohol-based perfumes for lasting presence, ensuring your scent is a timeless extension of your character.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative order-1 lg:order-2 group">
                <div className="absolute -inset-4 border border-[#B5A18B]/30 rounded-3xl translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
                <img 
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Crafting Fragrance" 
                  className="relative rounded-3xl shadow-2xl w-full z-10 filter grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#B5A18B] rounded-full blur-[80px] opacity-20"></div>
              </div>
            </div>

            {/* Famous Quotes Section */}
            <div className="relative py-20">
              <div className="text-center mb-16">
                <div className="inline-block w-12 h-px bg-[#B5A18B]/50 mb-4"></div>
                <h3 className="text-2xl serif italic text-[#B5A18B]">Voices of Fragrance</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <div className="bg-white/5 border border-white/5 p-10 rounded-3xl hover:bg-white/10 transition-all group flex flex-col justify-between h-full">
                  <div className="mb-8">
                    <Quote size={32} className="text-[#B5A18B] mb-6 opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-xl serif italic leading-relaxed text-neutral-200">
                      "A woman who doesn't wear perfume has no future."
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-[#B5A18B]/30"></div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#B5A18B]">Coco Chanel</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/5 p-10 rounded-3xl hover:bg-white/10 transition-all group flex flex-col justify-between h-full">
                  <div className="mb-8">
                    <Quote size={32} className="text-[#B5A18B] mb-6 opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-xl serif italic leading-relaxed text-neutral-200">
                      "Odors have a power of persuasion stronger than that of words, appearances, emotions, or will."
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-[#B5A18B]/30"></div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#B5A18B]">Patrick Süskind</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/5 p-10 rounded-3xl hover:bg-white/10 transition-all group flex flex-col justify-between h-full">
                  <div className="mb-8">
                    <Quote size={32} className="text-[#B5A18B] mb-6 opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-xl serif italic leading-relaxed text-neutral-200">
                      "Long after one has forgotten what a woman wore, the memory of her perfume lingers."
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-[#B5A18B]/30"></div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#B5A18B]">Christian Dior</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Note */}
            <div className="mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="space-y-4 max-w-lg text-center md:text-left">
                <p className="text-[#B5A18B] text-[10px] font-bold uppercase tracking-[0.4em]">Bloomhaus Vision</p>
                <h4 className="text-3xl serif italic text-[#E8DCC4]">Nwajagu, Awele Chiagozikam</h4>
                <p className="text-neutral-400 font-light leading-relaxed">
                  "I started Bloomhaus because I wanted scents that didn't just 'smell good,' but 'felt right.' For me, perfume is the invisible piece of clothing that completes who you are."
                </p>
              </div>
              <div className="flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=300" 
                  alt="The Process" 
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/5 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#F5F5F0] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">BLOOMHAUS</h1>
            <p className="text-neutral-500 max-w-sm leading-relaxed">
              Experience scents that aren't just smells, but memories. Handcrafted fragrances from Nigeria to the world.
            </p>
            <div className="flex items-center gap-4">
              <a href={BRAND_INFO.instagram} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#E8DCC4] transition-colors shadow-sm">
                <Instagram size={18} />
              </a>
              <a href={BRAND_INFO.tiktok} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#E8DCC4] transition-colors shadow-sm">
                <Send size={18} />
              </a>
              <a href={BRAND_INFO.whatsappLink} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#E8DCC4] transition-colors shadow-sm">
                <MessageCircle size={18} />
              </a>
              <a href={`mailto:${BRAND_INFO.email}`} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#E8DCC4] transition-colors shadow-sm">
                <Mail size={18} />
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-sm">Shop</h4>
            <ul className="space-y-4 text-neutral-500 text-sm font-light">
              <li><a href="#shop" className="hover:text-black transition-colors">All Perfumes</a></li>
              <li><a href="#shop" className="hover:text-black transition-colors">Perfume Oils</a></li>
              <li><a href="#shop" className="hover:text-black transition-colors">Discovery Sets</a></li>
              <li><a href="#shop" className="hover:text-black transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-sm">Customer Care</h4>
            <ul className="space-y-4 text-neutral-500 text-sm font-light">
              <li><a href="#" className="hover:text-black transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Wholesale</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 border-t border-neutral-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Bloomhaus Perfumery. All rights reserved.</p>
          <p>Created with Love by Bloomhaus Studio</p>
        </div>
      </footer>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Your Selection <span className="text-sm font-light text-neutral-400">({cart.length})</span>
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 px-4">
                  <div className="w-24 h-24 bg-[#F5F5F0] rounded-full flex items-center justify-center mb-2">
                    <ShoppingBag size={40} className="text-[#B5A18B] opacity-50" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold serif text-[#2D2D2D]">Your selection is empty</h3>
                    <p className="text-neutral-500 leading-relaxed max-w-[280px]">Discover exquisite scents to add and create your personal fragrance profile!</p>
                  </div>
                  <button 
                    onClick={scrollToShop}
                    className="bg-[#2D2D2D] text-white px-10 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg active:scale-95 flex items-center gap-2"
                  >
                    Start Shopping <ChevronRight size={18} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 group">
                        <img src={item.image} className="w-20 h-24 object-cover rounded-lg bg-neutral-100 shadow-sm" />
                        <div className="flex-grow">
                          <div className="flex justify-between font-bold">
                            <h3>{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-neutral-300 hover:text-red-500 transition-colors">
                              <X size={16} />
                            </button>
                          </div>
                          <p className="text-[10px] text-neutral-500 mb-2 uppercase tracking-tight">{item.category}</p>
                          <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center border border-neutral-200 rounded-md">
                              <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-neutral-50 transition-colors">-</button>
                              <span className="px-3 text-xs font-bold">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-neutral-50 transition-colors">+</button>
                            </div>
                            <span className="font-bold text-sm">₦{(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6 pt-8 border-t border-neutral-100">
                    <h3 className="font-bold text-lg">Quote Information</h3>
                    <div className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="Full Name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#E8DCC4] transition-all"
                      />
                      <input 
                        type="text" 
                        placeholder="WhatsApp Number" 
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#E8DCC4] transition-all"
                      />
                      <textarea 
                        placeholder="Additional Notes (Optional)" 
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#E8DCC4] transition-all"
                      ></textarea>
                    </div>
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-neutral-50 border-t border-neutral-200 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Estimated Total</span>
                  <span>₦{cartTotal.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={!formData.name || !formData.whatsapp}
                  className="w-full bg-[#2D2D2D] text-white py-4 rounded-xl font-bold hover:bg-black transition-all disabled:bg-neutral-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                >
                  Send Quote Request <MessageCircle size={20} />
                </button>
                <p className="text-[10px] text-center text-neutral-400 uppercase tracking-widest">
                  Quote will be sent to Bloomhaus Admin via WhatsApp
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Recommendation Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsAiModalOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-[#B5A18B]">
                  <Sparkles size={24} />
                  <h3 className="text-2xl font-bold serif">Scent Finder AI</h3>
                </div>
                <button onClick={() => setIsAiModalOpen(false)} className="p-2 hover:bg-neutral-100 rounded-full">
                  <X size={20} />
                </button>
              </div>

              {!aiResponse ? (
                <div className="space-y-6">
                  <p className="text-neutral-600 leading-relaxed">Tell us about your style, your mood, or the memories you want to evoke. Our AI expert will suggest the perfect Bloomhaus scent for you.</p>
                  <textarea 
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="e.g., I love fresh morning rain and the smell of clean laundry..."
                    className="w-full px-6 py-4 rounded-2xl bg-neutral-50 border-none focus:ring-2 focus:ring-[#E8DCC4] text-lg min-h-[150px]"
                  />
                  <button 
                    onClick={handleAiAsk}
                    disabled={isAiLoading || !aiInput.trim()}
                    className="w-full bg-[#B5A18B] text-white py-4 rounded-2xl font-bold hover:bg-[#A38E78] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
                  >
                    {isAiLoading ? "Consulting our library..." : "Find My Scent"}
                  </button>
                </div>
              ) : (
                <div className="space-y-8 animate-fade-in">
                  <div className="bg-[#FAF9F6] p-6 rounded-2xl border-l-4 border-[#B5A18B] italic text-neutral-700 leading-relaxed text-lg">
                    "{aiResponse}"
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => { setAiResponse(""); setAiInput(""); }}
                      className="flex-1 py-4 border border-neutral-200 rounded-2xl font-bold hover:bg-neutral-50 transition-all"
                    >
                      Try Another
                    </button>
                    <button 
                      onClick={() => setIsAiModalOpen(false)}
                      className="flex-1 py-4 bg-[#2D2D2D] text-white rounded-2xl font-bold hover:bg-black transition-all"
                    >
                      Browse Store
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
