import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
export const appConfig: ApplicationConfig = {
  providers: [
      
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withFetch()) //Registra el servicio HttpClient globalmente, httpclient es un servicio que permite hacer peticiones HTTP
    //uso de la API Fetch como mecanismo de un cliente para realizar solicitudes HTTP (como GET, POST, etc.) a servidores web y recibir sus respuestas
  ]
};
