import React from 'react'
import ProductCard from '../shared/ProductCard'

const classicItems = [
  { id: 'c1', name: 'Classic: Silhouette I', price: '120,000', oldPrice: '145,000', tag: 'New Season', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504661/download_-_2026-05-11T140107.701_b5qny6.jpg' },
  { id: 'c2', name: 'Classic: Silhouette II', price: '95,000', oldPrice: '120,000', tag: 'New Season', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504660/download_-_2026-05-11T140212.761_oolni6.jpg' },
  { id: 'c3', name: 'Classic: Silhouette III', price: '150,000', oldPrice: '180,000', tag: 'Atelier Piece', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504660/download_-_2026-05-11T140243.153_zzwdid.jpg' },
  { id: 'c4', name: 'Classic: Silhouette IV', price: '85,000', oldPrice: '99,000', tag: 'Limited Edition', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504656/Phyllis_Two_Piece_Set_-_Tailored_Scoop_Neck_Vest_Top_and_A_Line_Mini_Skirt_Set_with_Gold_Buttons_in_Chocolate_cqv9rz.jpg' },
  { id: 'c5', name: 'Classic: Silhouette V', price: '110,000', oldPrice: '130,000', tag: 'New Season', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504657/download_-_2026-05-11T140256.640_nu1xwb.jpg' },
  { id: 'c6', name: 'Classic: Silhouette VI', price: '135,000', oldPrice: '155,000', tag: 'Atelier Piece', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504655/download_-_2026-05-11T140349.994_mjd63f.jpg' },
  { id: 'c7', name: 'Classic: Silhouette VII', price: '72,000', oldPrice: '85,000', tag: 'Limited Edition', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504070/Wedding_guest_outfit_inspo_ok7ffq.jpg' },
  { id: 'c8', name: 'Classic: Silhouette VIII', price: '98,000', oldPrice: '115,000', tag: 'New Season', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504069/Chic_Chocolate_Brown_Strapless_Top_Trousers_ef98kg.jpg' },
  { id: 'c9', name: 'Classic: Silhouette IX', price: '140,000', oldPrice: '165,000', tag: 'Exclusive', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504068/download_-_2026-05-11T135001.274_v0cyyo.jpg' },
  { id: 'c10', name: 'Classic: Silhouette X', price: '95,000', oldPrice: '118,000', tag: 'New Season', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504068/download_-_2026-05-11T135136.749_j2mvf7.jpg' },
  { id: 'c11', name: 'Classic: Silhouette XI', price: '88,000', oldPrice: '102,000', tag: 'Limited Edition', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504064/3pcs_Retro_Chic_Commuter_Brown_Houndstooth_Wool_Suit_Set__Fitted_Blazer_Low-Waist_Skirt_Scarf_Includes_Shoulder_Pads_Tweed_Two_Piece_Set_Blazer_Set_For_Women_2_Piece_Sets_Woman_Classy_Burgundy_Outfit_Women_Blaze_fim7ly.jpg' },
  { id: 'c12', name: 'Classic: Silhouette XII', price: '105,000', oldPrice: '125,000', tag: 'Atelier Piece', img: 'https://res.cloudinary.com/daekf2xyt/image/upload/v1778504064/Utilitarian_Siren_ntgfmr.jpg' }
]

export default function ClassicFemaleGrid() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-4xl font-serif text-[#3C2A21]">The Classic Edit: Timeless Silhouettes</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
        {classicItems.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
