import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {AppComponent} from './app.component'
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';
import {AppRoutingModule} from './app-routing.module';
import {ButtonModule} from 'primeng/button';
import {Toolbar} from 'primeng/toolbar';
import {OAuthModule} from 'angular-oauth2-oidc';
import {BadgeModule} from 'primeng/badge';
import {DatePipe} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';
import {ToastModule} from 'primeng/toast';
import {MessageService, SharedModule} from 'primeng/api';
import {DividerModule} from 'primeng/divider';
import {InputTextModule} from 'primeng/inputtext';
import {TableModule} from "primeng/table";

// export function translateHttpLoaderFactory(http: HttpClient) {
//     return new TranslateHttpLoader(http, './assets/i18n/', '.json');
// }

@NgModule({
    declarations: [
        AppComponent,
        Toolbar,
    ],
    imports: [
        BrowserModule,
        HttpClientModule,
        BrowserAnimationsModule,
        RouterModule,
        OAuthModule.forRoot(),
        FormsModule,
        AppRoutingModule,
        ButtonModule,
        BadgeModule,
        ToastModule,
        DividerModule,
        InputTextModule,
        SharedModule,
        TableModule,
    ],
    providers: [
        DatePipe,
        HttpClient,
        TranslateModule,
        MessageService,
    ],
    bootstrap: [AppComponent],
})
export class AppModule {
}
