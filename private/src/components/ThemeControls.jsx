import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const themes = [['light', 'Light', Sun], ['dark', 'Dark', Moon], ['system', 'System', Monitor]];

export function ThemeControls() {
  const { modePreference, setMode } = useTheme();
  return <fieldset className="hub-theme-options">
    <legend className="sr-only">Colour theme</legend>
    {themes.map(([id, label, Icon]) => <label key={id}>
      <input type="radio" name="hub-theme" checked={id === modePreference} onChange={() => setMode(id)} />
      <span><Icon size={18} aria-hidden="true" />{label}</span>
    </label>)}
  </fieldset>;
}
