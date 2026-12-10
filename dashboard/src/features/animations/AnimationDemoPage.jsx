import { ImageStudio } from './ImageStudio';
import { webUrl } from '../../lib/webUrl';
import React, { useState, useEffect } from 'react';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { WavyLine } from '../../components/WavyLine';
import { useToast } from '../../components/Toast';
import {
  ANIMATION_PRESETS,
  getActiveProfileAnimation,
  setActiveProfileAnimation
} from '../../animations/config/animationRegistry';
import { cyberWingSvg } from '../../assets/animations/sampleImages';
import { AnimationContainer } from '../../animations/core/AnimationContainer';
import { ImageAnimation } from '../../animations/core/ImageAnimation';
import {
  Sparkles,
  Play,
  Check,
  RotateCcw,
  Image as ImageIcon,
  Sliders,
  Copy,
  Code2,
  Layers,
  ArrowRight,
  Eye
} from 'lucide-react';

export function AnimationDemoPage() {
  const { showToast } = useToast();

  // Active preset selection
  const [selectedPresetId, setSelectedPresetId] = useState(() => {
    return getActiveProfileAnimation().presetId;
  });

  // Animation parameters
  const [speed, setSpeed] = useState(3.2);
  const [size, setSize] = useState(52);
  const [effect, setEffect] = useState('float');
  const [spread, setSpread] = useState('md');
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(true);
  const [mirrorRight, setMirrorRight] = useState(true);

  // Image-based custom options
  const [isCustomImageMode, setIsCustomImageMode] = useState(false);
  const [leftImageUrl, setLeftImageUrl] = useState(cyberWingSvg);
  const [rightImageUrl, setRightImageUrl] = useState(cyberWingSvg);
  const [customImageUrlInput, setCustomImageUrlInput] = useState('');

  // Tab: 'presets' | 'images' | 'code'
  const [activeTab, setActiveTab] = useState('presets');

  // Currently applied preset on the home profile
  const [appliedPresetId, setAppliedPresetId] = useState(() => {
    return getActiveProfileAnimation().presetId;
  });

  const currentPreset = ANIMATION_PRESETS.find(p => p.id === selectedPresetId) || ANIMATION_PRESETS[0];

  // When switching presets, sync default props
  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setIsCustomImageMode(preset.type === 'image');
    if (preset.defaultProps) {
      if (preset.defaultProps.speed) setSpeed(preset.defaultProps.speed);
      if (preset.defaultProps.size) setSize(preset.defaultProps.size);
      if (preset.defaultProps.effect) setEffect(preset.defaultProps.effect);
      if (preset.defaultProps.leftImage) setLeftImageUrl(preset.defaultProps.leftImage);
      if (preset.defaultProps.rightImage) setRightImageUrl(preset.defaultProps.rightImage);
    }
    showToast(`Loaded ${preset.name}`);
  };

  const handleSelectImage = (image) => {
    setLeftImageUrl(image.url);
    setRightImageUrl(image.url);
    setIsCustomImageMode(true);
    setSize(image.defaultSize);
    setEffect(image.recommendedEffect);
    showToast(`Selected "${image.name}"`);
  };

  // Handle local file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/') || file.size > 512 * 1024) {
        showToast('Choose an image up to 512 KiB.', 'info');
        return;
      }
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const result = loadEvent.target?.result;
        if (typeof result === 'string') {
          setLeftImageUrl(result);
          setRightImageUrl(result);
          setIsCustomImageMode(true);
          showToast(`Uploaded image "${file.name}"!`);
        }
      };
      reader.onerror = () => showToast('Could not read the image.', 'info');
      reader.readAsDataURL(file);
    }
  };

  // Handle custom URL input
  const handleApplyCustomUrl = (e) => {
    e.preventDefault();
    const url = webUrl(customImageUrlInput);
    if (url) {
      setLeftImageUrl(url);
      setRightImageUrl(url);
      setIsCustomImageMode(true);
      showToast('Custom image URL applied to preview!');
    } else {
      showToast('Enter an HTTP or HTTPS image URL.', 'info');
    }
  };

  // Apply to home profile
  const handleApplyToHome = () => {
    const presetId = isCustomImageMode && currentPreset.type !== 'image' ? 'holo-stickers' : selectedPresetId;
    const customConfig = {
      speed,
      size,
      effect,
      mirrorRight,
      showLeft,
      showRight,
      leftImage: isCustomImageMode ? leftImageUrl : undefined,
      rightImage: isCustomImageMode ? rightImageUrl : undefined
    };
    if (!setActiveProfileAnimation(presetId, customConfig)) {
      showToast('Unable to save animation preferences.', 'info');
      return;
    }
    setAppliedPresetId(presetId);
    window.dispatchEvent(new Event('hub-animation-updated'));
    showToast('Animation applied to Home Profile.');
  };

  // Reset to default
  const handleResetToDefault = () => {
    if (!setActiveProfileAnimation('cyber-wings', {})) {
      showToast('Unable to reset animation preferences.', 'info');
      return;
    }
    setAppliedPresetId('cyber-wings');
    setSelectedPresetId('cyber-wings');
    setIsCustomImageMode(false);
    setSpeed(3.5);
    setSize(54);
    setEffect('float');
    window.dispatchEvent(new Event('hub-animation-updated'));
    showToast('Reset home profile animations to Cyber Wings default.');
  };

  // Generate current animated elements
  const renderPreviewElements = () => {
    if (isCustomImageMode) {
      return {
        left: (
          <ImageAnimation
            src={leftImageUrl}
            alt="Left preview"
            size={size}
            duration={speed}
            effect={effect}
            mirror={false}
          />
        ),
        right: (
          <ImageAnimation
            src={rightImageUrl}
            alt="Right preview"
            size={size}
            duration={speed}
            delay={speed * 0.25}
            effect={effect}
            mirror={mirrorRight}
          />
        )
      };
    }

    if (typeof currentPreset.component === 'function') {
      return currentPreset.component({ speed, size, effect });
    }

    return { left: null, right: null };
  };

  const previewElements = renderPreviewElements();

  return (
    <PageFrame>
      <section id="screen-animations" className="screen-view p-5 flex flex-col flex-1 space-y-6">

        {/* Page Header Bar */}
        <PageHeader title="# Profile Side Animations" />

        {/* Live Profile Sandbox / Preview Card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
            <span className="font-sketch text-xs font-semibold text-theme-text-primary flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-theme-accent" />
              <span>↓ live profile preview ↓</span>
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-theme-accent bg-theme-surface/70 px-2 py-0.5 rounded border border-theme-border">
                Preset: {currentPreset.name}
              </span>
              {appliedPresetId === selectedPresetId && (
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  <span>Active on Home</span>
                </span>
              )}
            </div>
          </div>

          {/* Blueprint Profile Container with Animations Attached on Left & Right */}
          <div className="relative overflow-hidden blueprint-border rounded-xl p-4 blueprint-grid-bg bg-theme-surface/40 shadow-inner">
            {/* Ambient Aura Glow Behind Profile */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-40 bg-theme-aura-glow rounded-full blur-2xl pointer-events-none pulse-glow-bg" />

            {/* Animation Container safely placing left and right decorative wings */}
            <AnimationContainer
              leftElement={previewElements?.left}
              rightElement={previewElements?.right}
              spread={spread}
              showLeft={showLeft}
              showRight={showRight}
            >
              <div className="text-center space-y-2 relative z-10">
                {/* Center Avatar flanked by Wavy Lines */}
                <div className="flex items-center justify-center gap-3">
                  <WavyLine className="text-theme-border" />
                  <ProfileAvatar />
                  <WavyLine className="text-theme-border" />
                </div>

                {/* Identity */}
                <div className="pt-0.5">
                  <h3 className="font-mono text-xs font-bold text-theme-text-primary tracking-tight">
                    Pathan Mansoor Ali Khan
                  </h3>
                  <span className="font-mono text-[11px] text-theme-accent font-medium">
                    @mansoorXcoder
                  </span>
                </div>

                {/* About Paragraph */}
                <div className="pt-1">
                  <span className="font-sketch text-xs text-theme-text-muted font-semibold block">
                    ↓ about ↓
                  </span>
                  <p className="text-xs text-theme-text-secondary max-w-sm mx-auto leading-relaxed pt-1 font-mono bg-theme-card/85 backdrop-blur-xs p-2.5 rounded-lg border border-theme-border shadow-xs">
                    Software engineer &amp; developer. Exploring clean architectures, machine learning models, and minimal blueprint user interfaces.
                  </p>
                </div>
              </div>
            </AnimationContainer>
          </div>

          {/* Action Bar: Apply to Home / Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleApplyToHome}
                className="blueprint-border bg-theme-accent text-theme-card hover:opacity-90 px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs active:scale-95"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Apply to Home Profile</span>
              </button>

              <button
                type="button"
                onClick={handleResetToDefault}
                className="blueprint-border bg-theme-surface hover:bg-theme-surface-hover text-theme-text-muted hover:text-theme-text-primary px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                title="Reset to default Cyber Wings"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
            </div>

            <span className="text-[10px] text-theme-text-muted">
              Changes persist across page reloads
            </span>
          </div>
        </div>

        {/* Tab Controls: Presets | Image-Based Studio | Customization Sliders */}
        <div className="space-y-4 pt-2">
          <div className="flex border-b border-theme-border gap-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('presets')}
              className={`px-3 py-1.5 border-b-2 transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'presets'
                  ? 'border-theme-accent text-theme-text-primary font-bold bg-theme-surface/40'
                  : 'border-transparent text-theme-text-muted hover:text-theme-text-primary'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-theme-accent" />
              <span>Presets ({ANIMATION_PRESETS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('images')}
              className={`px-3 py-1.5 border-b-2 transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'images'
                  ? 'border-theme-accent text-theme-text-primary font-bold bg-theme-surface/40'
                  : 'border-transparent text-theme-text-muted hover:text-theme-text-primary'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-theme-accent" />
              <span>Image-Based Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('controls')}
              className={`px-3 py-1.5 border-b-2 transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'controls'
                  ? 'border-theme-accent text-theme-text-primary font-bold bg-theme-surface/40'
                  : 'border-transparent text-theme-text-muted hover:text-theme-text-primary'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-theme-accent" />
              <span>Motion Controls</span>
            </button>
          </div>

          {/* TAB 1: PRESETS CATALOG */}
          {activeTab === 'presets' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ANIMATION_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id;
                const isApplied = appliedPresetId === preset.id;

                return (
                  <div
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`blueprint-border rounded-xl p-3.5 cursor-pointer transition flex flex-col justify-between group ${
                      isSelected
                        ? 'bg-theme-surface border-theme-accent shadow-sm'
                        : 'bg-theme-surface/30 hover:bg-theme-surface/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-theme-text-primary group-hover:text-theme-accent transition">
                          {preset.name}
                        </span>
                        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-theme-border bg-theme-card text-theme-accent">
                          {preset.badge}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-theme-text-secondary mt-1 leading-relaxed">
                        {preset.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-theme-border/50 text-[10px] font-mono">
                      <span className="text-theme-text-muted">{preset.category}</span>
                      <div className="flex items-center gap-1 text-theme-accent font-semibold">
                        {isApplied ? (
                          <span className="text-emerald-400 flex items-center gap-0.5">
                            <Check className="w-3 h-3" />
                            <span>Active</span>
                          </span>
                        ) : isSelected ? (
                          <span>Previewing</span>
                        ) : (
                          <span className="opacity-0 group-hover:opacity-100 transition">Preview →</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: IMAGE-BASED ANIMATION STUDIO */}
          {activeTab === 'images' && (
            <ImageStudio
              onSelectImage={handleSelectImage}
              onUpload={handleFileUpload}
              onApplyUrl={handleApplyCustomUrl}
              url={customImageUrlInput}
              onUrlChange={setCustomImageUrlInput}
            />
          )}

          {/* TAB 3: MOTION CONTROLS */}
          {activeTab === 'controls' && (
            <div className="blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Speed Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-theme-text-primary">
                    <label>Animation Speed (Duration)</label>
                    <span className="text-theme-accent font-bold">{speed.toFixed(1)}s</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="6.0"
                    step="0.2"
                    value={speed}
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-theme-text-muted">
                    <span>Fast (1.0s)</span>
                    <span>Gentle (6.0s)</span>
                  </div>
                </div>

                {/* Size Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-theme-text-primary">
                    <label>Element Size</label>
                    <span className="text-theme-accent font-bold">{size}px</span>
                  </div>
                  <input
                    type="range"
                    min="32"
                    max="72"
                    step="2"
                    value={size}
                    onChange={(e) => setSize(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-theme-text-muted">
                    <span>Compact (32px)</span>
                    <span>Large (72px)</span>
                  </div>
                </div>

                {/* Motion Effect */}
                <div className="space-y-1.5">
                  <label className="text-theme-text-primary block">Animation Effect Style</label>
                  <select
                    value={effect}
                    onChange={(e) => setEffect(e.target.value)}
                    className="w-full p-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary outline-none focus:ring-1 focus:ring-theme-accent cursor-pointer text-xs"
                  >
                    <option value="float">Float (Natural Bobbing)</option>
                    <option value="pulse">Pulse (Breathing Scale)</option>
                    <option value="spin">Spin (Continuous Rotate)</option>
                    <option value="swing">Swing (Subtle Tilt)</option>
                    <option value="shimmer">Shimmer (Brightness Glow)</option>
                    <option value="wave">Wave (Vertical Equalizer)</option>
                    <option value="bounce">Bounce (Dynamic Spring)</option>
                    <option value="glow">Glow (Luminous Aura)</option>
                    <option value="drift">Drift (Diagonal Sway)</option>
                  </select>
                </div>

                {/* Distance / Spread */}
                <div className="space-y-1.5">
                  <label className="text-theme-text-primary block">Distance from Center</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['tight', 'md', 'wide'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSpread(option)}
                        className={`p-1.5 rounded-lg border text-center uppercase tracking-wider text-[10px] cursor-pointer transition ${
                          spread === option
                            ? 'bg-theme-accent text-theme-card font-bold border-theme-accent'
                            : 'bg-theme-card text-theme-text-muted border-theme-border hover:text-theme-text-primary'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Side Toggles */}
              <div className="pt-3 border-t border-theme-border flex flex-wrap items-center gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showLeft}
                    onChange={(e) => setShowLeft(e.target.checked)}
                    className="rounded accent-emerald-400"
                  />
                  <span>Show Left Side</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showRight}
                    onChange={(e) => setShowRight(e.target.checked)}
                    className="rounded accent-emerald-400"
                  />
                  <span>Show Right Side</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={mirrorRight}
                    onChange={(e) => setMirrorRight(e.target.checked)}
                    className="rounded accent-emerald-400"
                  />
                  <span>Mirror Right Side Symmetrically</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Integration Instructions Card */}
        <div className="blueprint-border rounded-xl p-4 bg-theme-surface/20 space-y-2 font-mono text-xs">
          <div className="flex items-center gap-2 text-theme-text-primary font-bold">
            <Code2 className="w-4 h-4 text-theme-accent" />
            <span>How to use this in your code</span>
          </div>
          <p className="text-[11px] text-theme-text-secondary leading-relaxed">
            The profile section on the Home page is connected automatically! Clicking <strong>"Apply to Home Profile"</strong> will activate your selected animation.
          </p>
          <div className="p-2.5 rounded-lg bg-theme-card/90 blueprint-border overflow-x-auto text-[10px] text-theme-accent select-all">
            <code>
              {`<ProfileSideAnimations presetId="${selectedPresetId}" />`}
            </code>
          </div>
        </div>

        {/* In-Frame Footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
