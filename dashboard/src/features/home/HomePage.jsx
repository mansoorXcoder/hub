import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { homeWireframeCards } from '../../data/hubCards';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { ProfileHeader, StudyDetails } from '../../components/profile';
import { useToast } from '../../components/Toast';
import { Home, Sparkles } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleCardClick = (card) => {
    if (card.route) {
      navigate(card.route);
      showToast(`Opening ${card.title}`);
    } else {
      showToast(`${card.title} - ${card.badge}`);
    }
  };

  return (
    <PageFrame>
      {/* ======================================================== */}
      {/* SCREEN 1: # Home Page (Sketch Page 1)                    */}
      {/* Circle avatar + wavy marks + about + 4 box/cards +       */}
      {/* 3 study details + Footer                                 */}
      {/* ======================================================== */}
      <section id="screen-home" className="screen-view p-5 flex flex-col flex-1 space-y-6">

        {/* Wireframe header title bar */}
        <PageHeader
          title="# Home Page"
          rightSlot={
            <div className="flex items-center gap-2">
              <Link
                to="/animations"
                className="font-mono text-[11px] text-theme-accent hover:text-theme-text-primary bg-theme-surface/70 hover:bg-theme-surface border border-theme-border px-2 py-0.5 rounded flex items-center gap-1.5 transition cursor-pointer select-none"
                title="Explore Profile Side Animations"
              >
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>Animations Demo</span>
              </Link>
              <div className="font-mono text-[11px] text-theme-text-secondary bg-theme-surface/70 border border-theme-border px-2 py-0.5 rounded flex items-center gap-1 select-none">
                <Home className="w-3 h-3 text-theme-accent" />
                <span>Home</span>
              </div>
            </div>
          }
        />

        {/* Top Profile Header: avatar + name + about */}
        <ProfileHeader />

        {/* 2 Halves Side-by-Side: Left = 'cards', Right = 'study details' */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mt-2 flex-1 items-start">

          {/* Left Half: navigation cards */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
              <span className="font-sketch text-xs font-semibold text-theme-text-primary block">
                ↓ cards ↓
              </span>
              <span className="font-mono text-[10px] text-theme-text-muted">
                Total: {homeWireframeCards.length}
              </span>
            </div>

            <div id="editableBoxesContainer" className="space-y-2">
              {homeWireframeCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleCardClick(card)}
                  className="w-full text-left blueprint-border rounded-lg p-2.5 flex items-center justify-between bg-theme-surface/40 hover:bg-theme-surface cursor-pointer transition relative group hover:border-theme-accent min-h-[46px]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-theme-text-muted group-hover:bg-theme-accent transition" />
                    <span className="font-mono text-xs font-bold text-theme-text-primary">
                      {card.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-theme-text-muted font-mono">
                    {card.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Half: study details */}
          <StudyDetails />

        </div>

        {/* In-frame footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
