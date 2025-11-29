import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly key = 'app-theme';
  private currentTheme: 'light' | 'dark' = 'light';

  constructor() {
    const savedTheme = (localStorage.getItem(this.key) as 'light' | 'dark') || 'light';
    this.setTheme(savedTheme, false); // sin animación al iniciar
  }

  /**
   * 🌗 Cambia entre temas y guarda preferencia
   */
  toggleTheme(): void {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  /**
   * 🎨 Establece el tema y guarda en localStorage
   * @param theme 'light' | 'dark'
   * @param withTransition habilita o no la animación
   */
  setTheme(theme: 'light' | 'dark', withTransition: boolean = true): void {
    const root = document.documentElement;

    // ✨ Animación suave
    if (withTransition) {
      root.style.transition = 'background-color 0.4s ease, color 0.4s ease';
    } else {
      root.style.transition = '';
    }

    root.setAttribute('data-theme', theme);
    localStorage.setItem(this.key, theme);
    this.currentTheme = theme;

    // 🌓 Clase global para CSS opcional
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  /**
   * 🔍 Obtiene el tema actual
   */
  getTheme(): 'light' | 'dark' {
    return this.currentTheme;
  }
}


