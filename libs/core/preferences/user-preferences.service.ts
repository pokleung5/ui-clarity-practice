import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

export type ThemePreference = 'dark' | 'light' | 'system';
export type SupportedLocale = 'en' | 'fr';
export type InterfaceZoom = 1 | 1.15 | 1.3;

const THEME_KEY = 'clarity.preferences.theme';
const LOCALE_KEY = 'clarity.preferences.locale';
const ZOOM_KEY = 'clarity.preferences.zoom';

@Injectable({ providedIn: 'root' })
export class UserPreferencesService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<ThemePreference>(this.loadTheme());

  readonly locale = signal<SupportedLocale>(this.loadLocale());

  readonly interfaceZoom = signal<InterfaceZoom>(this.loadInterfaceZoom());

  constructor() {
    this.applyTheme(this.theme());
    this.applyInterfaceZoom(this.interfaceZoom());
  }

  setTheme(theme: ThemePreference): void {
    this.theme.set(theme);
    localStorage.setItem(THEME_KEY, theme);
    this.applyTheme(theme);
  }

  setLocale(locale: SupportedLocale): void {
    this.locale.set(locale);
    localStorage.setItem(LOCALE_KEY, locale);
  }

  setInterfaceZoom(zoom: InterfaceZoom): void {
    this.interfaceZoom.set(zoom);
    localStorage.setItem(ZOOM_KEY, String(zoom));
    this.applyInterfaceZoom(zoom);
  }

  private applyTheme(theme: ThemePreference): void {
    const prefersDark = globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
    const useDark = theme === 'dark' || (theme === 'system' && prefersDark);
    this.document.documentElement.classList.toggle('dark', useDark);
    this.document.documentElement.style.colorScheme = useDark ? 'dark' : 'light';
  }

  private loadTheme(): ThemePreference {
    const value = localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'system' ? value : 'dark';
  }

  private loadLocale(): SupportedLocale {
    return localStorage.getItem(LOCALE_KEY) === 'fr' ? 'fr' : 'en';
  }

  private applyInterfaceZoom(zoom: InterfaceZoom): void {
    this.document.documentElement.style.setProperty('--interface-zoom', String(zoom));
  }

  private loadInterfaceZoom(): InterfaceZoom {
    const value = Number(localStorage.getItem(ZOOM_KEY));
    return value === 1.15 || value === 1.3 ? value : 1;
  }
}
