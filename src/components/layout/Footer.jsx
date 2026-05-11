import React from 'react'

const Footer = () => (
  <footer className="bg-white text-[#3C2A21] px-10 py-20 border-t border-[#3C2A21]/10 flex flex-col md:flex-row justify-between items-start gap-12">
    <div>
      <h2 className="text-xl tracking-[0.5em] mb-6">MARIS</h2>
      <p className="text-[10px] max-w-xs leading-loose">Privacy Policy / Terms of Service / Cookie Settings<br/>© 2026 MARIS HAUTE COUTURE</p>
    </div>
    <div className="grid grid-cols-2 gap-16 uppercase text-[10px] tracking-[0.2em] font-light">
      <div className="flex flex-col gap-4">
        <a href="#">Instagram</a>
        <a href="#">Vogue Runway</a>
      </div>
      <div className="flex flex-col gap-4">
        <a href="#">Bespoke</a>
        <a href="#">Stockists</a>
      </div>
    </div>
  </footer>
);

export default Footer;
