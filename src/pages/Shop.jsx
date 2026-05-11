import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import ClassicFemaleGrid from '../components/shop/ClassicFemaleGrid';
import ProductCard from '../components/shared/ProductCard';

const shopData = {
  dresses: [
    { id: 1, name: "Evening Gala Silhouette", price: "120,000", oldPrice: "150,000", tag: "Limited Edition", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg" },
    { id: 2, name: "Midnight Prom Gown", price: "95,500", tag: "New Season", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/PromGirl__Prom_Dresses_Homecoming_Dresses_Prom_Shoes_c4e7o6.jpg" },
    { id: 3, name: "Frascara Editorial", price: "150,000", oldPrice: "180,000", tag: "Atelier Piece", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg" },
    { id: 4, name: "Ivory Satin Slip", price: "85,000", tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051644.151_cdcaib.jpg" },
    { id: 5, name: "The Esme Burgundy", price: "110,000", oldPrice: "130,000", tag: "Limited Edition", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Esme___Burgundy_Square-Neck_Maxi_Dress_With_Cape_Sleeves_ltvghi.jpg" },
    { id: 6, name: "Shirin Crepe High Neck", price: "135,000", tag: "Exclusive", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Shirin_crepe_high_neck_dress_-_The_Festive_Collection_-_21SIX_Winter_Mini_Collection__This_evening_gown_radiates_elegance_and_sophistication_making_it_a_perfect_choice_for_fes_z9mk1t.jpg" },
    { id: 7, name: "Gardenia Flare", price: "72,000", tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/download_-_2026-05-10T051538.152_gfuecp.jpg" },
    { id: 8, name: "Azure Dream Gown", price: "98,000", tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/download_-_2026-05-10T051532.888_qmyeua.jpg" },
    { id: 9, name: "Botanical Print Maxi", price: "88,000", tag: "Seasonal", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Brown_Ivory_Botanical_Print_Maxi_Dress_Elegance_gs56tj.jpg" },
    { id: 10, name: "Obsidian Chic", price: "105,000", tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg" },
    { id: 11, name: "Monochrome Abstract", price: "92,000", tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Abstract_Grace_in_Monochrome_h6rgip.jpg" },
    { id: 12, name: "Empire State Evening", price: "180,000", oldPrice: "205,000", tag: "Atelier Piece", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Official_Online_Store_United_States_vqsqpw.jpg" }
  ],
  corporate: [
    { id: 16, name: "Executive Two-Piece", price: "75,000", rating: 5, tag: "Work-Class", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/New_in___Two_piece_set_for_working_class_ladies_available_as_seen__Price__75_000_naira_only__53_To_order_kindly_send_a_DM_or_WhatsApp___2349160753378_We_deliver_worldwide__Note__This_page_doesn_t_support_scam__qtij5f.jpg" },
    { id: 17, name: "Formal Curve Dress", price: "68,000", rating: 4, tag: "Plus+", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/Plus_Size_Formal_Occasion_Dresses_Over_40_e0l39k.jpg" },
    { id: 18, name: "CEO Power Suit", price: "95,000", rating: 5, tag: "Boss", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/download_-_2026-05-10T050447.220_g3qstq.jpg" },
    { id: 19, name: "Valentina Lace Midi", price: "82,000", rating: 4, tag: "Pre-Order", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451218/Xpluswear_Design_Plus_Size_Valentines_Red_Round_Neck_Pocket_Elegant_Cut_Out_Lace_Midi_Dresses_Pre-Order_Red-L_10-12_lyaule.jpg" },
    { id: 20, name: "Business Midnight Set", price: "77,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/download_-_2026-05-10T092420.000_my5hui.jpg" },
    { id: 25, name: "Knitted Maxi Noir", price: "88,000", rating: 5, tag: "3D-Knit", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451208/Xpluswear_Design_Plus_Size_Formal_Black_Mock_Neck_Long_Sleeve_Bodycon_Elegant_3D_Knitted_Maxi_Dresses_Pre-Order_Black-3XL_22-24_kx4yf9.jpg" }
  ],
  jewelry: [
    { id: 21, name: "Royal Burgundy Suite", price: "45,000", rating: 5, tag: "Set", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/Asymmetric_Burgundy_Necklace_Earrings_Ring_Bracelet_Luxury_Jewelry_Set_uioekd.jpg" },
    { id: 22, name: "Bohemian Flora Set", price: "32,000", rating: 4, tag: "New", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/1_Set_Of_Trendy_2024_New_Bohemian_Style_Tree_Leaves_Shaped_Floral_Elements_Necklace_Earrings_And_Ring_For_Women_Daily_Wear_Banquet_Party_And_Mother_s_Day_Gift_c8fnip.jpg" },
    { id: 23, name: "Golden Leaf Choker", price: "28,500", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/2_pe%C3%A7as_Colar_Choker_Curto_Exagerado_de_Contas_Grandes_na_Moda_para_Mulheres_Conjunto_de_Colar_de_Contas_Estilo_Punk_Presente_de_FestaDescobri_produtos_incr%C3%ADveis_no_SHEIN_com_venha_conferir_o9winw.jpg" },
    { id: 24, name: "Pearl Adornment Set", price: "55,000", rating: 5, tag: "Luxury", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451209/3pcs_Luxurious_Elegant_And_Charming_Pearl_Flower_Pendant_Necklace_And_Earrings_Set_For_Women_Perfect_For_Parties_And_Gifting_zxxtw4.jpg" },
    { id: 26, name: "Vintage Flower Set", price: "38,000", rating: 4, tag: "Vintage", img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/1_Set_de_collar_anillo_y_pendientes_de_estilo_vintage_elegante_y_vers%C3%A1til_para_mujer_rkidwq.jpg" },
    { id: 27, name: "Irregular Pearl Drops", price: "24,000", rating: 5, tag: null, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/Set_Of_4_Pairs_Irregular_Geometric_Large_And_Small_Flower_Inlaid_Pearl_Pendant_Vintage_And_Exaggerated_Lady_Earrings_For_European_And_American_StyleI_discovered_amazing_products_on_SHEIN_com_come_check_them_out_fcokl7.jpg" }
  ]
};

// ProductCard moved to src/components/shared/ProductCard.jsx

const Shop = () => {
  return (
    <div className="bg-[#F9F7F2] min-h-screen pt-16 pb-20">
      {/* Minimized Header */}
      <header className="max-w-[1400px] mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-[#3C2A21]/10 pb-6 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-serif text-[#3C2A21] italic">The Curated Edit</h2>
            <p className="text-[9px] tracking-[0.3em] text-[#3C2A21]/50 uppercase mt-1">Refining Luxury for 2026</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-widest text-[#3C2A21]/70">
              <button onClick={() => document.getElementById('dresses')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="hover:text-[#3C2A21] transition-colors">Dresses</button>
              <button onClick={() => document.getElementById('corporate')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="hover:text-[#3C2A21] transition-colors">Corporate</button>
              <button onClick={() => document.getElementById('jewelry')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="hover:text-[#3C2A21] transition-colors">Jewelry</button>
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-[#3C2A21]/40" />
              <input 
                type="text" 
                placeholder="Find a piece..." 
                className="bg-transparent border border-[#3C2A21]/10 rounded-full py-1.5 pl-8 pr-4 text-[11px] focus:outline-none focus:border-[#3C2A21]/40 text-[#3C2A21]" 
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 space-y-24">
        {/* OPENING SECTION: CLASSIC FEMALE WEARS */}
        <ClassicFemaleGrid />

        {/* SECTION: DRESSES */}
        <section id="dresses">
          <div className="mb-8 flex items-baseline gap-4">
            <h3 className="text-xl font-serif text-[#3C2A21]">Evening & Gala</h3>
            <div className="h-[1px] flex-grow bg-[#3C2A21]/5"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
            {shopData.dresses.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* SECTION: CORPORATE */}
        <section id="corporate">
          <div className="mb-8 flex items-baseline gap-4">
            <h3 className="text-xl font-serif text-[#3C2A21]">The Executive Suite</h3>
            <div className="h-[1px] flex-grow bg-[#3C2A21]/5"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
            {shopData.corporate.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>

        {/* SECTION: JEWELRY */}
        <section id="jewelry">
          <div className="mb-8 flex items-baseline gap-4">
            <h3 className="text-xl font-serif text-[#3C2A21]">Fine Adornments</h3>
            <div className="h-[1px] flex-grow bg-[#3C2A21]/5"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
            {shopData.jewelry.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Shop;