// import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

// import { AppModule } from './app/app.module';

// platformBrowserDynamic().bootstrapModule(AppModule, {
//   ngZoneEventCoalescing: true
// })
//   .catch(err => console.error(err));


import { mount } from './bootstrap';

// 🔥 expose mount immediately when bundle loads
(window as any).angularUsersMFE = { mount };

console.log('Angular MFE registered');
