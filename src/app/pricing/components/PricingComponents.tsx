'use client';

import { useState } from 'react';
import { 
  Check, X, Star, Shield, Clock, TrendingUp, BookOpen, 
  Award, Users, Zap, ChevronDown, ChevronUp, CreditCard,
  Lock, Mail, Phone, MessageCircle, ExternalLink
} from 'lucide-react';

// ============================================
// HEADER COMPONENT
// ============================================
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-bold text-[#0B3D91]">SimulaPro</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a href="#como-funciona" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
              Como Funciona
            </a>
            <a href="#planos" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
              Planos
            </a>
            <a href="#depoimentos" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
              Depoimentos
            </a>
            <a href="#faq" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
              FAQ
            </a>
            <a href="#" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
              Entrar
            </a>
            <button className="bg-[#FFC857] hover:bg-[#FFB627] text-gray-900 px-6 py-2.5 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg">
              Comprar Créditos
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
              <span className="w-full h-0.5 bg-gray-900"></span>
              <span className="w-full h-0.5 bg-gray-900"></span>
              <span className="w-full h-0.5 bg-gray-900"></span>
            </div>}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <a href="#como-funciona" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
                Como Funciona
              </a>
              <a href="#planos" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
                Planos
              </a>
              <a href="#depoimentos" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
                Depoimentos
              </a>
              <a href="#faq" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
                FAQ
              </a>
              <a href="#" className="text-gray-700 hover:text-[#0B3D91] transition-colors font-medium">
                Entrar
              </a>
              <button className="bg-[#FFC857] hover:bg-[#FFB627] text-gray-900 px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg w-full">
                Comprar Créditos
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

// ============================================
// HERO COMPONENT
// ============================================
export function Hero() {
  return (
    <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-gradient-to-br from-[#0B3D91] via-[#0B3D91] to-[#1FB6FF] text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-[#FFC857]" />
              <span className="text-sm font-medium">Atualizado para 2025</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Passe nas provas com treinos reais — ENEM, SARESP e CNH
            </h1>
            
            <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
              Simulados fiéis, correção inteligente e planos pensados pra você — do básico ao expert.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button className="bg-[#FFC857] hover:bg-[#FFB627] text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-2xl">
                Comece com Créditos
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg transition-all border-2 border-white/30">
                Ver Planos VIP / Master
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#FFC857]" />
                <span>Mais de 1.200.000 questões resolvidas</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#FFC857]" />
                <span>Avaliações instantâneas</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-[#FFC857]" />
                <span>Suporte 24/7</span>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md mx-auto">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-gray-600">ENEM 2025 - Matemática</span>
                  <span className="bg-[#0B3D91] text-white text-xs px-3 py-1 rounded-full">45:00</span>
                </div>
                <p className="text-gray-800 text-sm mb-4 leading-relaxed">
                  Uma empresa produziu 1.200 unidades de um produto em janeiro. Em fevereiro, a produção aumentou 15%. Quantas unidades foram produzidas em fevereiro?
                </p>
                <div className="space-y-2">
                  {['A) 1.080', 'B) 1.200', 'C) 1.380', 'D) 1.500', 'E) 1.800'].map((option, i) => (
                    <button key={i} className="w-full text-left px-4 py-3 bg-white hover:bg-[#1FB6FF]/10 rounded-xl transition-colors text-sm border border-gray-200">
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-medium transition-colors">
                  Marcar para revisar
                </button>
                <button className="flex-1 bg-[#0B3D91] hover:bg-[#0B3D91]/90 text-white py-3 rounded-xl font-medium transition-colors">
                  Próxima →
                </button>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#FFC857]/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#1FB6FF]/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// WHY IT WORKS COMPONENT
// ============================================
export function WhyItWorks() {
  const features = [
    {
      icon: BookOpen,
      title: 'Banco de questões realistas',
      description: 'Questões alinhadas ao estilo das provas reais, com gabaritos e comentários por especialistas.'
    },
    {
      icon: Award,
      title: 'Comentários por especialistas',
      description: 'Cada questão vem com explicação detalhada passo a passo para você entender de verdade.'
    },
    {
      icon: TrendingUp,
      title: 'Nível adaptativo',
      description: 'O sistema identifica suas dificuldades e ajusta os treinos para você evoluir mais rápido.'
    },
    {
      icon: Clock,
      title: 'Relatórios de desempenho',
      description: 'Acompanhe sua evolução com gráficos, estatísticas e insights personalizados.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Por que funciona
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Tecnologia e pedagogia trabalhando juntas para sua aprovação
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 rounded-2xl border border-gray-200 hover:border-[#1FB6FF] transition-all hover:shadow-xl group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// HOW IT WORKS COMPONENT
// ============================================
export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Compre créditos ou ative VIP/Master',
      description: 'Escolha o plano ideal para seu ritmo de estudos e objetivos.',
      image: '💳'
    },
    {
      number: '2',
      title: 'Escolha sua prova',
      description: 'ENEM, SARESP ou CNH — simulados fiéis ao formato oficial.',
      image: '📚'
    },
    {
      number: '3',
      title: 'Faça o simulado',
      description: 'Tempo real, correção automática e interface igual à prova real.',
      image: '✍️'
    },
    {
      number: '4',
      title: 'Receba seu relatório',
      description: 'Análise completa com gabarito comentado e plano de estudos personalizado.',
      image: '📊'
    }
  ];

  return (
    <section id="como-funciona" className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Como funciona
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Simples, rápido e eficiente — comece a treinar em minutos
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0B3D91] via-[#1FB6FF] to-[#0B3D91] opacity-20"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-gray-200 hover:border-[#1FB6FF] transition-all hover:shadow-xl">
                {/* Number badge */}
                <div className="w-12 h-12 bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 relative z-10">
                  {step.number}
                </div>
                
                {/* Emoji illustration */}
                <div className="text-5xl mb-4 text-center">
                  {step.image}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// PRICING TABLE COMPONENT
// ============================================
export function PricingTable() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const creditPackages = [
    {
      credits: 50,
      price: 19.90,
      description: 'Ideal para 5 simulados curtos',
      popular: false
    },
    {
      credits: 200,
      price: 69.90,
      description: 'Melhor custo-benefício',
      popular: true
    },
    {
      credits: 500,
      price: 149.90,
      description: 'Para quem treina intensamente',
      popular: false
    }
  ];

  const vipPlans = [
    {
      name: 'VIP Mensal',
      price: 29.90,
      period: '/mês',
      credits: '300 Créditos/mês',
      features: [
        '1 simulado comentado por professor',
        'Fila prioritária de correção',
        'Mapas de estudo personalizados',
        'Rank mensal exclusivo',
        'Suporte prioritário'
      ]
    },
    {
      name: 'VIP Trimestral',
      price: 79.90,
      period: '/3 meses',
      credits: '1000 Créditos totais',
      features: [
        'Bônus de 50 Créditos',
        '3 simulados comentados',
        'Fila prioritária de correção',
        'Mapas de estudo personalizados',
        'Rank mensal exclusivo',
        'Suporte prioritário'
      ],
      popular: true
    }
  ];

  const masterPlans = [
    {
      name: 'Master Anual',
      price: 599.90,
      period: '/ano',
      features: [
        'Acesso total (Básico → Expert)',
        'Créditos ilimitados em simulados padrão',
        '3 mentorias gravadas',
        'Certificado digital',
        'Relatórios avançados',
        'Suporte VIP 24/7',
        'Atualizações gratuitas'
      ],
      popular: false
    },
    {
      name: 'Master Vitalício',
      price: 1499.00,
      period: 'pagamento único',
      features: [
        'Acesso perpétuo',
        'Tudo do Master Anual',
        'Atualizações vitalícias',
        'Prioridade máxima',
        'Acesso antecipado a novos recursos',
        'Comunidade exclusiva',
        'Certificado premium'
      ],
      popular: true,
      highlight: true
    }
  ];

  return (
    <section id="planos" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Planos e Preços
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Escolha o plano perfeito para seu ritmo de estudos
          </p>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            Créditos são consumidos por questão/ajuda extra — veja o uso exato no modal de cada plano
          </p>
        </div>

        {/* CRÉDITOS (Consumíveis) */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Créditos <span className="text-[#1FB6FF]">(Consumíveis)</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {creditPackages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative bg-white rounded-2xl border-2 p-6 sm:p-8 transition-all hover:shadow-2xl ${
                  pkg.popular ? 'border-[#FFC857] shadow-xl scale-105' : 'border-gray-200 hover:border-[#1FB6FF]'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFC857] text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    Melhor custo-benefício
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold text-[#0B3D91] mb-2">
                    {pkg.credits}
                  </div>
                  <div className="text-gray-600 font-medium mb-4">Créditos</div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    R$ {pkg.price.toFixed(2)}
                  </div>
                  <p className="text-sm text-gray-600">{pkg.description}</p>
                </div>

                <button className={`w-full py-3 rounded-xl font-bold transition-all hover:scale-105 ${
                  pkg.popular 
                    ? 'bg-[#FFC857] hover:bg-[#FFB627] text-gray-900' 
                    : 'bg-[#0B3D91] hover:bg-[#0B3D91]/90 text-white'
                }`}>
                  Comprar Agora
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* VIP (Assinatura) */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Planos <span className="text-[#1FB6FF]">VIP</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {vipPlans.map((plan, index) => (
              <div 
                key={index}
                className={`relative bg-white rounded-2xl border-2 p-6 sm:p-8 transition-all hover:shadow-2xl ${
                  plan.popular ? 'border-[#1FB6FF] shadow-xl scale-105' : 'border-gray-200 hover:border-[#1FB6FF]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1FB6FF] text-white px-4 py-1 rounded-full text-sm font-bold">
                    Mais popular
                  </div>
                )}
                
                <div className="mb-6">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-[#0B3D91]">R$ {plan.price.toFixed(2)}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-[#1FB6FF] font-semibold">{plan.credits}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-[#1FB6FF] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-bold transition-all hover:scale-105 ${
                  plan.popular 
                    ? 'bg-[#1FB6FF] hover:bg-[#1FB6FF]/90 text-white' 
                    : 'bg-[#0B3D91] hover:bg-[#0B3D91]/90 text-white'
                }`}>
                  Assinar {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* MASTER (Top Tier) */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
            Planos <span className="text-[#FFC857]">Master</span>
          </h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {masterPlans.map((plan, index) => (
              <div 
                key={index}
                className={`relative rounded-2xl border-2 p-6 sm:p-8 transition-all hover:shadow-2xl ${
                  plan.highlight 
                    ? 'bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] border-[#FFC857] shadow-2xl scale-105 text-white' 
                    : 'bg-white border-gray-200 hover:border-[#FFC857]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFC857] text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    Recomendado
                  </div>
                )}
                
                <div className="mb-6">
                  <h4 className={`text-2xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h4>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className={`text-4xl font-bold ${plan.highlight ? 'text-[#FFC857]' : 'text-[#0B3D91]'}`}>
                      R$ {plan.price.toFixed(2)}
                    </span>
                    <span className={plan.highlight ? 'text-white/80' : 'text-gray-600'}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-[#FFC857]' : 'text-[#1FB6FF]'}`} />
                      <span className={plan.highlight ? 'text-white' : 'text-gray-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-bold transition-all hover:scale-105 ${
                  plan.highlight 
                    ? 'bg-[#FFC857] hover:bg-[#FFB627] text-gray-900' 
                    : 'bg-[#0B3D91] hover:bg-[#0B3D91]/90 text-white'
                }`}>
                  Quero Master — Acesso Total
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Microcopy de segurança */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600 flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="w-4 h-4 text-[#1FB6FF]" />
              Compra segura
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[#1FB6FF]" />
              7 dias de garantia
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-[#1FB6FF]" />
              Ativação imediata
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// CREDIT SYSTEM EXPLANATION
// ============================================
export function CreditSystem() {
  const usageExamples = [
    { action: '1 questão objetiva', credits: 1 },
    { action: '1 questão com comentário escrito', credits: 2 },
    { action: '1 questão com vídeo explicativo', credits: 5 },
    { action: 'Simulado ENEM completo (90 questões)', credits: 90 },
    { action: 'Simulado CNH (30 questões)', credits: 30 },
    { action: 'Correção de redação por IA', credits: 10 },
    { action: 'Correção de redação por professor', credits: 50 }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Como funcionam os Créditos
            </h2>
            <p className="text-lg text-gray-600">
              Sistema transparente — você sabe exatamente quanto gasta em cada ação
            </p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 sm:p-8 shadow-xl">
            <div className="space-y-4">
              {usageExamples.map((example, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#1FB6FF]/5 transition-colors"
                >
                  <span className="text-gray-700 font-medium">{example.action}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-[#0B3D91]">{example.credits}</span>
                    <span className="text-gray-600">crédito{example.credits > 1 ? 's' : ''}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-[#0B3D91]/5 to-[#1FB6FF]/5 rounded-xl border border-[#1FB6FF]/20">
              <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FFC857]" />
                Dica Pro
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Planos VIP e Master incluem pacotes de créditos mensais ou ilimitados. 
                Ideal para quem treina com frequência e quer economia máxima!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// TESTIMONIALS COMPONENT
// ============================================
export function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Aprovada no ENEM 2024',
      score: '850 pontos',
      image: '👩‍🎓',
      text: 'Consegui aumentar minha nota em 150 pontos em 3 meses! Os simulados são idênticos à prova real e os comentários me ajudaram a entender onde eu errava.'
    },
    {
      name: 'João Santos',
      role: 'Passou na CNH de primeira',
      score: '100% de acerto',
      image: '👨‍💼',
      text: 'Fiz todos os simulados de CNH e passei de primeira na prova teórica. O sistema de revisão espaçada é perfeito para memorizar as regras de trânsito.'
    },
    {
      name: 'Ana Costa',
      role: 'Professora de Matemática',
      score: 'Uso com meus alunos',
      image: '👩‍🏫',
      text: 'Recomendo para todos os meus alunos. Os relatórios detalhados me ajudam a identificar as dificuldades de cada um e personalizar as aulas.'
    },
    {
      name: 'Pedro Oliveira',
      role: 'Estudante SARESP',
      score: 'Nível Avançado',
      image: '👨‍🎓',
      text: 'O plano Master valeu cada centavo. Acesso ilimitado aos simulados e mentorias que realmente fazem diferença. Minha nota no SARESP foi excelente!'
    },
    {
      name: 'Carla Mendes',
      role: 'Concurseira',
      score: 'Aprovada em 2024',
      image: '👩‍💻',
      text: 'Uso o SimulaPro para treinar raciocínio lógico e português. A qualidade das questões é superior a outros apps que testei. Super recomendo!'
    },
    {
      name: 'Lucas Ferreira',
      role: 'Estudante Medicina',
      score: '920 pontos no ENEM',
      image: '👨‍⚕️',
      text: 'O sistema adaptativo focou nas minhas fraquezas e me fez evoluir rápido. Consegui a nota que precisava para Medicina. Gratidão eterna!'
    }
  ];

  return (
    <section id="depoimentos" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Quem já passou com a gente
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Milhares de aprovações em ENEM, SARESP, CNH e concursos
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 rounded-2xl border border-gray-200 hover:border-[#1FB6FF] transition-all hover:shadow-xl"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-5xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFC857] text-[#FFC857]" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">"{testimonial.text}"</p>
              <div className="inline-flex items-center gap-2 bg-[#1FB6FF]/10 px-3 py-1 rounded-full">
                <Award className="w-4 h-4 text-[#1FB6FF]" />
                <span className="text-sm font-semibold text-[#0B3D91]">{testimonial.score}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Partner logos placeholder */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-600 mb-6">Confiado por escolas e instituições</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            <div className="text-2xl font-bold text-gray-400">ESCOLA A</div>
            <div className="text-2xl font-bold text-gray-400">COLÉGIO B</div>
            <div className="text-2xl font-bold text-gray-400">CURSINHO C</div>
            <div className="text-2xl font-bold text-gray-400">INSTITUTO D</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECURITY & GUARANTEE
// ============================================
export function Security() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-16 h-16 mx-auto mb-6 text-[#FFC857]" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Compra 100% Segura e Garantida
          </h2>
          <p className="text-xl text-white/90 mb-12">
            Sua satisfação é nossa prioridade. Teste sem riscos!
          </p>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Shield className="w-10 h-10 mx-auto mb-4 text-[#FFC857]" />
              <h3 className="font-bold text-lg mb-2">7 Dias de Garantia</h3>
              <p className="text-white/80 text-sm">
                Não gostou? Devolvemos seu dinheiro sem perguntas
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Lock className="w-10 h-10 mx-auto mb-4 text-[#FFC857]" />
              <h3 className="font-bold text-lg mb-2">Pagamento Seguro</h3>
              <p className="text-white/80 text-sm">
                Criptografia SSL e parceiros certificados
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Users className="w-10 h-10 mx-auto mb-4 text-[#FFC857]" />
              <h3 className="font-bold text-lg mb-2">Dados Protegidos</h3>
              <p className="text-white/80 text-sm">
                Conformidade total com LGPD
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
              🔒 Stripe
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
              💳 PagSeguro
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
              💰 PayPal
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
              🏦 PIX
            </div>
          </div>

          <p className="text-sm text-white/70 max-w-2xl mx-auto">
            Todos os pagamentos são processados por provedores terceirizados certificados. 
            Seus dados pessoais são tratados conforme nossa Política de Privacidade. 
            Garantia de reembolso válida em até 7 dias após compra, desde que não haja 
            consumo de créditos superiores a 30% do pacote.
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FAQ COMPONENT
// ============================================
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como os créditos funcionam?',
      answer: 'Você usa 1 crédito por questão objetiva simples. Recursos extras como vídeos explicativos (5 créditos) ou correção por professor (50 créditos) consomem mais. Veja a tabela completa na seção "Como funcionam os Créditos".'
    },
    {
      question: 'Posso mudar de plano depois?',
      answer: 'Sim! Você pode fazer upgrade a qualquer momento. Se mudar de Créditos para VIP ou Master, aproveitamos o saldo restante. Downgrades são processados no próximo ciclo de cobrança.'
    },
    {
      question: 'Quais formas de pagamento aceitam?',
      answer: 'Aceitamos cartão de crédito (até 3x sem juros), PIX, boleto bancário, PayPal e PagSeguro. Pagamentos via PIX são aprovados instantaneamente.'
    },
    {
      question: 'Como funciona o reembolso?',
      answer: 'Você tem 7 dias para solicitar reembolso total, desde que não tenha consumido mais de 30% dos créditos do pacote. Basta entrar em contato pelo suporte e processamos em até 5 dias úteis.'
    },
    {
      question: 'Os simulados são iguais às provas reais?',
      answer: 'Sim! Nossos simulados seguem fielmente o formato, número de questões, tempo e estilo das provas oficiais (ENEM, SARESP, CNH). Questões são elaboradas por especialistas e revisadas constantemente.'
    },
    {
      question: 'Posso usar offline?',
      answer: 'Sim, no plano VIP e Master você pode baixar simulados para fazer offline. A sincronização dos resultados acontece quando você voltar online.'
    },
    {
      question: 'Tem suporte se eu tiver dúvidas?',
      answer: 'Sim! Todos os planos incluem suporte por e-mail e chat. Planos VIP e Master têm suporte prioritário com resposta em até 2 horas.'
    },
    {
      question: 'Créditos expiram?',
      answer: 'Créditos avulsos não expiram. Créditos mensais do plano VIP expiram no final do ciclo (mas você recebe novos no próximo mês). Plano Master tem créditos ilimitados.'
    }
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-600">
              Tudo o que você precisa saber antes de começar
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden transition-all hover:border-[#1FB6FF]"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-bold text-gray-900 pr-4">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-[#1FB6FF] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Ainda tem dúvidas?</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#" className="inline-flex items-center gap-2 text-[#1FB6FF] hover:text-[#0B3D91] font-medium transition-colors">
                <Mail className="w-5 h-5" />
                contato@simulapro.com
              </a>
              <a href="#" className="inline-flex items-center gap-2 text-[#1FB6FF] hover:text-[#0B3D91] font-medium transition-colors">
                <MessageCircle className="w-5 h-5" />
                Chat ao vivo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// CHECKOUT MODAL
// ============================================
export function CheckoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'pix'>('credit');
  const [coupon, setCoupon] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-900">Finalizar Compra</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h4 className="font-bold text-gray-900 mb-4">Resumo do Pedido</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">200 Créditos</span>
                <span className="font-semibold text-gray-900">R$ 69,90</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Desconto (cupom PROMO10)</span>
                <span className="text-green-600">- R$ 6,99</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-[#0B3D91]">R$ 62,91</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <h4 className="font-bold text-gray-900 mb-4">Forma de Pagamento</h4>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('credit')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'credit'
                    ? 'border-[#1FB6FF] bg-[#1FB6FF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-6 h-6 mx-auto mb-2 text-[#0B3D91]" />
                <div className="text-sm font-medium">Cartão de Crédito</div>
                <div className="text-xs text-gray-600">3x sem juros</div>
              </button>
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'pix'
                    ? 'border-[#1FB6FF] bg-[#1FB6FF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Zap className="w-6 h-6 mx-auto mb-2 text-[#0B3D91]" />
                <div className="text-sm font-medium">PIX</div>
                <div className="text-xs text-gray-600">Aprovação instantânea</div>
              </button>
            </div>
          </div>

          {/* Coupon */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cupom de Desconto
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Digite seu cupom"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1FB6FF]"
              />
              <button className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-xl font-medium transition-colors">
                Aplicar
              </button>
            </div>
          </div>

          {/* CTA */}
          <button className="w-full bg-[#FFC857] hover:bg-[#FFB627] text-gray-900 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-lg mb-4">
            Finalizar Compra — R$ 62,91
          </button>

          <p className="text-center text-sm text-gray-600">
            🔒 Compra segura • 7 dias de garantia • Ativação imediata
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================
// FOOTER COMPONENT
// ============================================
export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0B3D91] to-[#1FB6FF] rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">SimulaPro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Sua plataforma completa de preparação para ENEM, SARESP e CNH. 
              Treine com qualidade profissional.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Como Funciona</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Planos e Preços</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Simulados ENEM</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Simulados SARESP</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Simulados CNH</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Carreiras</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Imprensa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Parceiros</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contato</a></li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  contato@simulapro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400 text-center sm:text-left">
              © 2025 SimulaPro. Todos os direitos reservados. 
              SimulaPro é uma plataforma de preparação educacional e não é órgão oficial de exames.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
