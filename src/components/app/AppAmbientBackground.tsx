import type {AppTab} from './tabs';
import {AuthHeroDecor} from '../auth/AuthHeroDecor';

interface AppAmbientBackgroundProps {
  /** Kept for shell API stability; logged-in shell uses CSS texture, not tab wallpapers. */
  activeTab: AppTab;
}

/**
 * Logged-in ambient layer — auth wallpaper (statues) + static vignette.
 */
export function AppAmbientBackground({activeTab}: AppAmbientBackgroundProps) {
  void activeTab;

  return (
    <div className="app-ambient-bg app-ambient-bg--static" aria-hidden="true">
      <AuthHeroDecor />
      <div className="app-ambient-bg__base" />
      <div className="app-ambient-bg__mesh" />
      <div className="app-ambient-bg__grain" />
      <div className="app-ambient-bg__vignette" />
    </div>
  );
}
