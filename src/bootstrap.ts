import 'zone.js'; // 🔥 MUST BE FIRST

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

export async function mount(
  el: HTMLElement,
  options?: { basePath?: string },
): Promise<() => void> {
  console.log('Angular MFE mount called');

  const angularRoot = document.createElement('app-root');
  el.appendChild(angularRoot);

  const baseHref = options?.basePath ?? '/mfe/angular-users/';
  const existingBase = document.querySelector('base');

  if (existingBase) {
    existingBase.setAttribute('href', baseHref);
  } else {
    const base = document.createElement('base');
    base.href = baseHref;
    document.head.appendChild(base);
  }

  const moduleRef = await platformBrowserDynamic().bootstrapModule(AppModule);

  return () => {
    moduleRef.destroy();
    el.innerHTML = '';
  };
}
