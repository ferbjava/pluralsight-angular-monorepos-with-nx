import { appConfig } from './app/app.config';

import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';

const webCallbackUrl = `${window.location.origin}/callback`;

console.log('Running with endpoint', environment.server);

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, appConfig);
