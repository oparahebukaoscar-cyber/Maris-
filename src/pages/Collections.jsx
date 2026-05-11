import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Search, Filter } from 'lucide-react';

// --- DATA STRUCTURE ---
const shopData = {
  dresses: [
    { id: 1, name: "Evening Gala Silhouette", price: "120,000", rating: 5, tag: "New", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg" },
    { id: 2, name: "Midnight Prom Gown", price: "95,500", rating: 4, tag: "Popular", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/PromGirl__Prom_Dresses_Homecoming_Dresses_Prom_Shoes_c4e7o6.jpg" },
    { id: 3, name: "Frascara Editorial", price: "150,000", rating: 5, tag: "Elite", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg" },
    { id: 4, name: "Ivory Satin Slip", price: "85,000", rating: 4, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051644.151_cdcaib.jpg" },
    { id: 5, name: "The Esme Burgundy", price: "110,000", rating: 5, tag: "Limited", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Esme___Burgundy_Square-Neck_Maxi_Dress_With_Cape_Sleeves_ltvghi.jpg" },
    { id: 6, name: "Shirin Crepe High Neck", price: "135,000", rating: 5, tag: "Exclusive", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Shirin_crepe_high_neck_dress_-_The_Festive_Collection_-_21SIX_Winter_Mini_Collection__This_evening_gown_radiates_elegance_and_sophistication_making_it_a_perfect_choice_for_fes_z9mk1t.jpg" },
    { id: 7, name: "Gardenia Flare", price: "72,000", rating: 4, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/download_-_2026-05-10T051538.152_gfuecp.jpg" },
    { id: 8, name: "Azure Dream Gown", price: "98,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/download_-_2026-05-10T051532.888_qmyeua.jpg" },
    { id: 9, name: "Botanical Print Maxi", price: "88,000", rating: 4, tag: "Seasonal", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Brown_Ivory_Botanical_Print_Maxi_Dress_Elegance_gs56tj.jpg" },
    { id: 10, name: "Obsidian Chic", price: "105,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg" },
    { id: 11, name: "Monochrome Abstract", price: "92,000", rating: 3, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Abstract_Grace_in_Monochrome_h6rgip.jpg" },
    { id: 12, name: "Empire State Evening", price: "180,000", rating: 5, tag: "Elite", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Official_Online_Store_United_States_vqsqpw.jpg" },
    { id: 13, name: "The Alabaster Column", price: "115,000", rating: 4, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/download_-_2026-05-10T051301.338_r6cybh.jpg" },
    { id: 14, name: "Silk Wrap Noir", price: "89,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/download_-_2026-05-10T051137.000_cnwkoo.jpg" },
    { id: 15, name: "Graceful Pleats", price: "76,000", rating: 4, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/download_-_2026-05-10T051114.055_vawn9p.jpg" }
  ],
  corporate: [
    { id: 16, name: "Executive Two-Piece", price: "75,000", rating: 5, tag: "Work-Class", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/New_in___Two_piece_set_for_working_class_ladies_available_as_seen__Price__75_000_naira_only__53_To_order_kindly_send_a_DM_or_WhatsApp___2349160753378_We_deliver_worldwide__Note__This_page_doesn_t_support_scam__qtij5f.jpg" },
    { id: 17, name: "Formal Curve Dress", price: "68,000", rating: 4, tag: "Plus+", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/Plus_Size_Formal_Occasion_Dresses_Over_40_e0l39k.jpg" },
    { id: 18, name: "CEO Power Suit", price: "95,000", rating: 5, tag: "Boss", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/download_-_2026-05-10T050447.220_g3qstq.jpg" },
    { id: 19, name: "Valentina Lace Midi", price: "82,000", rating: 4, tag: "Pre-Order", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/Xpluswear_Design_Plus_Size_Valentines_Red_Round_Neck_Pocket_Elegant_Cut_Out_Lace_Midi_Dresses_Pre-Order_Red-L_10-12_lyaule.jpg" },
    { id: 20, name: "Business Midnight Set", price: "77,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/download_-_2026-05-10T092420.000_my5hui.jpg" }
  ],
  jewelry: [
    { id: 21, name: "Royal Burgundy Suite", price: "45,000", rating: 5, tag: "Set", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/Asymmetric_Burgundy_Necklace_Earrings_Ring_Bracelet_Luxury_Jewelry_Set_uioekd.jpg" },
    { id: 22, name: "Bohemian Flora Set", price: "32,000", rating: 4, tag: "New", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/1_Set_Of_Trendy_2024_New_Bohemian_Style_Tree_Leaves_Shaped_Floral_Elements_Necklace_Earrings_And_Ring_For_Women_Daily_Wear_Banquet_Party_And_Mother_s_Day_Gift_c8fnip.jpg" },
    { id: 23, name: "Golden Leaf Choker", price: "28,500", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/2_pe%C3%A7as_Colar_Choker_Curto_Exagerado_de_Contas_Grandes_na_Moda_para_Mulheres_Conjunto_de_Colar_de_Contas_Estilo_Punk_Presente_de_FestaDescobri_produtos_incr%C3%ADveis_no_SHEIN_com_venha_conferir_o9winw.jpg" },
    { id: 24, name: "Pearl Adornment Set", price: "55,000", rating: 5, tag: "Luxury", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451209/3pcs_Luxurious_Elegant_And_Charming_Pearl_Flower_Pendant_Necklace_And_Earrings_Set_For_Women_Perfect_For_Parties_And_Gifting_zxxtw4.jpg" }
  ]
};

// --- SUB-COMPONENT: PRODUCT CARD ---
const ProductCard = ({ item }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group bg-white/40 p-3 rounded-sm shadow-sm hover:shadow-xl transition-all duration-500"
  >
    <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-gray-100">
      {item.tag && (
        <div className="absolute top-2 left-2 z-10 bg-[#3C2A21] text-white text-[9px] uppercase tracking-widest px-2 py-1">
          {item.tag}
        </div>
      )}
      <img 
        src={item.img} 
        alt={item.name} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
      />
      <button className="absolute bottom-0 w-full bg-[#3C2A21] text-white py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center items-center gap-2 text-[10px] uppercase tracking-tighter">
        <ShoppingBag size={14} /> Reserve Piece
      </button>
    </div>
    
    <div className="px-1">
      <h4 className="text-[#3C2A21] font-serif text-sm truncate">{item.name}</h4>
      <div className="flex items-center gap-1 my-1">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={11} 
            fill={i < item.rating ? "#D4AF37" : "transparent"} 
            stroke={i < item.rating ? "#D4AF37" : "#3C2A2150"} 
          />
        ))}
        <span className="text-[9px] text-[#3C2A21]/50 ml-1 italic">{item.rating}.0</span>
      </div>
      <p className="text-[#3C2A21] font-bold text-xs mt-2">₦{item.price}</p>
    </div>
  </motion.div>
);

// --- MAIN PAGE ---
const Shop = () => {
  return (
    <div className="bg-[#F9F7F2] min-h-screen pt-24 pb-20">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] tracking-[0.5em] text-[#3C2A21]/60 uppercase block mb-4">
          The 2026 Seasonal Catalog
        </motion.span>
        <h2 className="text-5xl md:text-7xl font-serif text-[#3C2A21] italic mb-8">The Curated Edit</h2>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-y border-[#3C2A21]/10 py-6 gap-4">
          <div className="flex gap-8 text-[11px] uppercase tracking-widest text-[#3C2A21]">
            <button className="hover:italic">All Collections</button>
            <button className="hover:italic">Bespoke</button>
            <button className="hover:italic">Limited</button>
          </div>
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Search boutique..." 
              className="w-full bg-transparent border-b border-[#3C2A21]/30 py-2 pl-8 text-xs focus:outline-none focus:border-[#3C2A21] text-[#3C2A21]" 
            />
            <Search size={14} className="absolute left-0 top-1/2 -translate-y-1/2 text-[#3C2A21]" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-32">
        
        {/* SECTION: DRESSES */}
        <section>
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="text-3xl font-serif text-[#3C2A21]">Evening & Gala</h3>
              <p className="text-xs text-[#3C2A21]/60 mt-2 uppercase tracking-widest">Formal Wear / Gowns</p>
            </div>
            <Filter size={18} className="text-[#3C2A21]" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {shopData.dresses.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* SECTION: CORPORATE */}
        <section>
          <div className="mb-10 border-l-4 border-[#3C2A21] pl-6">
            <h3 className="text-3xl font-serif text-[#3C2A21]">The Executive Suite</h3>
            <p className="text-xs text-[#3C2A21]/60 mt-2">Tailored for the modern visionary.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {shopData.corporate.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* SECTION: JEWELRY */}
        <section>
          <div className="text-right mb-10">
            <h3 className="text-3xl font-serif text-[#3C2A21]">Fine Adornments</h3>
            <p className="text-xs text-[#3C2A21]/60 mt-2 uppercase tracking-[0.2em]">Crafted Brilliance</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {shopData.jewelry.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Shop;