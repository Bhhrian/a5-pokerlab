import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import {App} from './app/app';
import {Simulator,Compare} from './app/market';
bootstrapApplication(App,{providers:[provideRouter([{path:'',component:Simulator},{path:'compare',component:Compare},{path:'**',redirectTo:''}])] }).catch(console.error);