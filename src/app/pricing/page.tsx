'use client';

import { useState } from 'react';
import { 
  Header, 
  Hero, 
  WhyItWorks, 
  HowItWorks, 
  PricingTable, 
  CreditSystem,
  Testimonials,
  Security,
  FAQ,
  CheckoutModal,
  Footer 
} from './components/PricingComponents';

export default function PricingPage() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags (handled by metadata export below) */}
      
      <Header />
      
      <main>
        <Hero />
        <WhyItWorks />
        <HowItWorks />
        <PricingTable />
        <CreditSystem />
        <Testimonials />
        <Security />
        <FAQ />
      </main>

      <Footer />

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />

      {/* Floating CTA (mobile) */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
        <button 
          onClick={() => setCheckoutOpen(true)}
          className="w-full bg-[#FFC857] hover:bg-[#FFB627] text-gray-900 py-4 rounded-xl font-bold shadow-2xl transition-all hover:scale-105"
        >
          Começar Agora
        </button>
      </div>
    </div>
  );
}

// SEO Metadata
export const metadata = {
  title: 'SimulaPro — Simulados ENEM, SARESP & CNH | Treine e Passe',
  description: 'Treine para o ENEM, SARESP e prova da CNH com simulados reais, correção instantânea, comentários e planos com Créditos, VIP e Master.',
  openGraph: {
    title: 'SimulaPro — Simulados ENEM, SARESP & CNH | Treine e Passe',
    description: 'Treine para o ENEM, SARESP e prova da CNH com simulados reais, correção instantânea, comentários e planos com Créditos, VIP e Master.',
    images: ['/og-image.png'], // Adicione a imagem do hero aqui
  },
};
