import React, { useState } from 'react';
import { profileConfig } from '../../data/profile';
import { getActiveAvatarUrl, getAllAvatars } from '../../data/avatars';
import { WavyLine } from '../WavyLine';
import { ProfileAvatar } from '../ProfileAvatar';
import { ProfileSideAnimations } from '../../animations';

/**
 * ProfileHeader
 *
 * The top profile card shown on the Home page:
 * ambient aura glow, avatar flanked by wavy lines, decorative side animations,
 * name, handle, and the "about" paragraph.
 *
 * All text values come from profileConfig.
 * Animations are supplied modularly via ProfileSideAnimations.
 */
export function ProfileHeader() {
  const avatarUrl = getActiveAvatarUrl();

  return (
    <div className="relative overflow-hidden blueprint-border rounded-xl p-4 blueprint-grid-bg bg-theme-surface/40 shadow-inner floating-card">
      {/* Ambient Aura Glow Behind Profile */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-40 h-40 bg-theme-aura-glow rounded-full blur-2xl pointer-events-none pulse-glow-bg" />

      {/* Modular Profile Side Animations (Left & Right Flanks) */}
      <ProfileSideAnimations />

      <div className="text-center space-y-2 relative z-10">
        {/* Avatar flanked by wavy lines */}
        <div className="flex items-center justify-center gap-3">
          <WavyLine className="text-theme-border" />
          <ProfileAvatar src={avatarUrl} />
          <WavyLine className="text-theme-border" />
        </div>

        {/* Name + Handle */}
        <ProfileIdentity />

        {/* About text */}
        <ProfileAbout />
      </div>
    </div>
  );
}

/**
 * ProfileIdentity
 *
 * Renders the name and handle below the avatar.
 * Reads from profileConfig — edit in src/data/profile.js.
 */
export function ProfileIdentity() {
  return (
    <div className="pt-0.5">
      <h1 className="font-mono text-xs font-bold text-theme-text-primary tracking-tight">
        {profileConfig.name}
      </h1>
      <span className="font-mono text-[11px] text-theme-accent font-medium">
        {profileConfig.handle}
      </span>
    </div>
  );
}

/**
 * ProfileAbout
 *
 * Renders the "↓ about ↓" label and the about paragraph.
 * Uses `aboutWireframe` with `about` as fallback.
 * Edit values in src/data/profile.js.
 */
export function ProfileAbout() {
  return (
    <div className="pt-1">
      <span className="font-sketch text-xs text-theme-text-muted font-semibold block">
        ↓ about ↓
      </span>
      <p className="text-xs text-theme-text-secondary max-w-sm mx-auto leading-relaxed pt-1 font-mono bg-theme-card/85 backdrop-blur-xs p-2.5 rounded-lg border border-theme-border shadow-xs">
        {profileConfig.aboutWireframe || profileConfig.about}
      </p>
    </div>
  );
}

/**
 * ProfileStatusBadge
 *
 * Renders the online status indicator dot + label.
 * Edit status in src/data/profile.js → userCustomProfile.status
 */
export function ProfileStatusBadge() {
  const { status } = profileConfig;
  return (
    <div className="flex items-center gap-1.5 justify-center">
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: status?.indicatorColor || '#10b981' }}
      />
      <span className="font-mono text-[10px] text-theme-text-muted">
        {status?.label || 'Active'}
      </span>
    </div>
  );
}
