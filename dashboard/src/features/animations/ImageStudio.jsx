import { Image as ImageIcon, Upload } from 'lucide-react';
import { SAMPLE_IMAGES } from '../../assets/animations/sampleImages';

export function ImageStudio({ onSelectImage, onUpload, onApplyUrl, url, onUrlChange }) {
  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-3">
        <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
          <span className="font-bold text-theme-text-primary flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-theme-accent" />
            <span>Sample Vector Image Assets</span>
          </span>
          <span className="text-[10px] text-theme-text-muted">Click to preview</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {SAMPLE_IMAGES.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() => onSelectImage(img)}
              className="blueprint-border rounded-lg p-2 bg-theme-card hover:bg-theme-surface transition flex items-center gap-2 text-left cursor-pointer group"
            >
              <img src={img.url} alt={img.name} className="w-8 h-8 object-contain shrink-0 group-hover:scale-110 transition-transform" />
              <div className="min-w-0">
                <span className="font-bold text-[11px] text-theme-text-primary block truncate group-hover:text-theme-accent">
                  {img.name}
                </span>
                <span className="text-[9px] text-theme-text-muted block truncate">
                  {img.recommendedEffect}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Image Upload & URL input */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Upload Local File */}
        <div className="blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-2">
          <span className="font-bold text-theme-text-primary block">
            Upload Custom Image / Icon
          </span>
          <p className="text-[11px] text-theme-text-muted leading-relaxed">
            Select any local PNG, SVG, JPG, or WebP to preview it as an animated flank.
          </p>
          <label className="blueprint-border rounded-lg p-2.5 bg-theme-card hover:bg-theme-surface flex items-center justify-center gap-2 cursor-pointer transition text-theme-accent font-bold text-xs mt-2">
            <Upload className="w-4 h-4" />
            <span>Choose Local Image File (up to 512 KiB)</span>
            <input
              type="file"
              accept="image/*"
              onChange={onUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Provide Image URL */}
        <div className="blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-2">
          <span className="font-bold text-theme-text-primary block">
            Provide Image URL
          </span>
          <p className="text-[11px] text-theme-text-muted leading-relaxed">
            Paste any public image or badge URL from the web.
          </p>
          <form onSubmit={onApplyUrl} className="flex gap-2 mt-2">
            <input
              type="url"
              placeholder="https://.../badge.png"
              value={url}
              onChange={(e) => onUrlChange(e.target.value)}
              className="flex-1 p-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary outline-none focus:ring-1 focus:ring-theme-accent text-xs"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-theme-accent text-theme-card font-bold hover:opacity-90 shrink-0 cursor-pointer"
            >
              Apply
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
