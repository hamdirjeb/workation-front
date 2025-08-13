import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {AppModule} from './app/app.module';

function setBaseHref(): void {
    const baseHref = window.location.pathname;

    // Adjust the baseHref logic as needed
    const baseElement = document.createElement('base');
    baseElement.href = baseHref;
    document.head.appendChild(baseElement);
}

setBaseHref();

platformBrowserDynamic().bootstrapModule(AppModule)
    .catch(err => console.error(err));
