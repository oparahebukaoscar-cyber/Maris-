import React from 'react';
import MarisHero from '../components/home/MarisHero';
import WhiteEleganceSection from '../components/home/WhiteEleganceSection';
import Lookbook from '../components/home/Lookbook';
import MajesticMarquee from '../components/shared/MajesticMarquee';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/shared/ProductCard';

const homePreview = {
  evening: [
    { id: 1, name: "Gala Silhouette", price: "120,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg" },
    { id: 3, name: "Frascara Editorial", price: "150,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Frascara_Fall_Winter_2024_eewaz7.jpg" },
    { id: 5, name: "The Esme Burgundy", price: "110,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Esme___Burgundy_Square-Neck_Maxi_Dress_With_Cape_Sleeves_ltvghi.jpg" },
    { id: 6, name: "Shirin Crepe", price: "135,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/Shirin_crepe_high_neck_dress_-_The_Festive_Collection_-_21SIX_Winter_Mini_Collection__This_evening_gown_radiates_elegance_and_sophistication_making_it_a_perfect_choice_for_fes_z9mk1t.jpg" },
  ],
  jewelry: [
    { id: 21, name: "Royal Burgundy Suite", price: "45,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/Asymmetric_Burgundy_Necklace_Earrings_Ring_Bracelet_Luxury_Jewelry_Set_uioekd.jpg" },
    { id: 22, name: "Bohemian Flora", price: "32,000", rating: 4, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/1_Set_Of_Trendy_2024_New_Bohemian_Style_Tree_Leaves_Shaped_Floral_Elements_Necklace_Earrings_And_Ring_For_Women_Daily_Wear_Banquet_Party_And_Mother_s_Day_Gift_c8fnip.jpg" },
    { id: 24, name: "Pearl Adornment", price: "55,000", rating: 5, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451209/3pcs_Luxurious_Elegant_And_Charming_Pearl_Flower_Pendant_Necklace_And_Earrings_Set_For_Women_Perfect_For_Parties_And_Gifting_zxxtw4.jpg" },
    { id: 26, name: "Vintage Flower Set", price: "38,000", rating: 4, img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451210/1_Set_de_collar_anillo_y_pendientes_de_estilo_vintage_elegante_y_vers%C3%A1til_para_mujer_rkidwq.jpg" },
  ]
};

const Home = ({ onNavigate = () => {} }) => {
  return (
    <div className="bg-white overflow-hidden">
      {/* 1. HERO SECTION: Clean, minimal, deep shift */}
      <MarisHero 
        img="https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/The_Ultimate_Guide_to_Wedding_Dressing_rnewb8.jpg"
        title="Royal Radiance"
        ctaLeft="Shop Jewelry"
        ctaRight="Shop Dresses"
        onNavigate={onNavigate}
        contentShift="pt-64"
      />

      {/* 2. WHITE ELEGANCE: New curated section directly under hero */}
      <WhiteEleganceSection />

      {/* 3. RAZOR MARQUEE: Minimalist Editorial */}
      <MajesticMarquee text="THE 2026 ARCHIVE • DEFINING THE NEW STANDARD • LUXURY REDEFINED • THE MARIS EDIT •" />
      {/* 3. DRESS PREVIEW: (Pure White BG) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 flex flex-col items-center">
            <span className="text-[10px] tracking-[0.5em] text-[#3C2A21]/40 uppercase mb-4">Collection 01</span>
            <h2 className="text-4xl font-serif text-[#3C2A21]">The Evening Gala</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {homePreview.evening.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* 4. SECOND MARQUEE (Minimal) */}
      <MajesticMarquee text="CRAFTED FOR ROYALTY • CRAFTED FOR ROYALTY • CRAFTED FOR ROYALTY •" />

      {/* 5. JEWELRY PREVIEW: (Soft Beige BG) */}
      <section className="py-32 bg-[#F9F7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 flex flex-col items-center">
            <span className="text-[10px] tracking-[0.5em] text-[#3C2A21]/40 uppercase mb-4">Adornments</span>
            <h2 className="text-4xl font-serif text-[#3C2A21]">Fine Jewelry</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {homePreview.jewelry.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* 6. LOOKBOOK: Full Width Excellence */}
      <section id="lookbook">
        <Lookbook 
          images={[
            "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451211/download_-_2026-05-10T051742.554_nkywkr.jpg",
            "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451214/download_-_2026-05-10T051029.209_yvopcc.jpg",
            "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451212/black_outfit_ovynze.jpg",
            "https://res.cloudinary.com/daekf2xyt/image/upload/v1778451213/Official_Website_waah88.jpg"
          ]}
        />
      </section>

      {/* Spacer: Royal breathing room between last product/preview and footer */}
      <div className="py-24 bg-white" />

      <Footer />
    </div>
  );
};

export default Home;