import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'modules', label: '五大能力', icon: '🎯' },
    { id: 'welcome', label: '欢迎', icon: '👋' },
    { id: 'philosophy', label: '教学理念', icon: '💡' },
    { id: 'class-structure', label: '课程结构', icon: '📚' },
    { id: 'dr-infinity', label: 'Dr. Infinity', icon: '🤖' },
    { id: 'classroom-rules', label: '课堂规则', icon: '✨' },
    { id: 'parent-support', label: '家长支持', icon: '🙏' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/98 backdrop-blur-lg shadow-2xl py-2' : 'bg-white/95 backdrop-blur-md shadow-xl py-3'} border-b-2 border-brand-gold/30`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group hover:scale-105 transition-transform duration-300"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src="/new-logo.png" alt="AInfinite Logo" className="w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:rotate-180 duration-700 ease-in-out drop-shadow-xl" />
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black text-brand-navy tracking-tight leading-none">
                AInfinite
              </span>
              <span className="text-[10px] md:text-xs font-bold text-brand-gold uppercase tracking-[0.2em] leading-none mt-0.5">
                Innovation Society
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-700 hover:text-brand-navy hover:bg-brand-gold/10 rounded-lg transition-all duration-200"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-brand-gold/10 hover:bg-brand-gold/20 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6 text-brand-navy" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-brand-gold/20 pt-4">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="flex items-center gap-3 px-4 py-3 text-base font-bold text-slate-700 hover:text-brand-navy hover:bg-brand-gold/10 rounded-lg transition-all duration-200 text-left"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;