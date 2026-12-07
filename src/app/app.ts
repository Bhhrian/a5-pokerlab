import {Component} from '@angular/core';
import {RouterLink,RouterLinkActive,RouterOutlet} from '@angular/router';
@Component({selector:'app-header',imports:[RouterLink,RouterLinkActive],template:`<header><a class="brand" routerLink="/">MARKET / TIME MACHINE</a><nav aria-label="Main navigation"><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Simulator</a><a routerLink="/compare" routerLinkActive="active">Compare</a><button (click)="contrast=!contrast; toggle()" [attr.aria-pressed]="contrast">High contrast</button></nav></header>`})
export class Header {contrast=false; toggle(){document.body.classList.toggle('contrast',this.contrast);}}
@Component({selector:'app-root',imports:[Header,RouterOutlet],template:`<a class="skip" href="#main">Skip to content</a><app-header/><main id="main"><router-outlet/></main><footer>Historical simulations only · USD · No fees or taxes included.</footer>`})
export class App {}