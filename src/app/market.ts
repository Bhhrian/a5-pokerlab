import {Component,Input,ChangeDetectorRef,inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {CurrencyPipe,DecimalPipe} from '@angular/common';
const assets=['BTC','ETH','SOL'];
const earliest: Record<string,string>={BTC:'2022-01-01',ETH:'2022-01-01',SOL:'2022-01-01'};
type Result={asset:string,start:number,end:number,value:number,profit:number,percent:number};
async function price(asset:string,date:string):Promise<number>{
 const timestamp=Math.floor(Date.parse(date+'T00:00:00Z')/1000);
 const start=new Date(timestamp*1000).toISOString();
 const end=new Date((timestamp+86400)*1000).toISOString();
 const url='https://api.exchange.coinbase.com/products/'+asset+'-USD/candles?granularity=86400&start='+encodeURIComponent(start)+'&end='+encodeURIComponent(end);
 try{
 const response=await fetch(url); if(!response.ok)throw Error('HTTP '+response.status);
 const data=await response.json();
 const candle=Array.isArray(data)?data.find((row:any)=>Array.isArray(row)&&row[0]===timestamp):undefined;
 const p=candle?.[3];
 if(typeof p!=='number'||p<=0)throw Error('No daily candle');
 return p;
 }catch{
 const response=await fetch('https://min-api.cryptocompare.com/data/pricehistorical?fsym='+asset+'&tsyms=USD&ts='+timestamp).catch(()=>null);
 if(!response?.ok)throw Error('Market data unavailable for '+asset+' on '+date+'. Try another date or retry later.');
 const data=await response.json();const p=data[asset]?.USD;
 if(typeof p!=='number'||p<=0)throw Error('No price available for '+asset+' on '+date+'.');
 return p;
 }
}
async function calculate(asset:string,date:string,amount:number):Promise<Result>{
 const today=new Date().toISOString().slice(0,10);
 const [start,end]=await Promise.all([price(asset,date),price(asset,today)]);
 const value=amount*end/start;
 return {asset,start,end,value,profit:value-amount,percent:(end/start-1)*100};
}
@Component({selector:'result-card',imports:[CurrencyPipe,DecimalPipe],template:`<article class="result"><h2>{{result.asset}}</h2><p>Hypothetical value</p><strong class="value">{{result.value|currency}}</strong><p [class.loss]="result.profit<0" class="gain">{{result.profit|currency}} ({{result.percent|number:'1.2-2'}}%)</p><p>Starting price: {{result.start|currency}} · Latest daily opening price: {{result.end|currency}}</p></article>`})
export class ResultCard {@Input({required:true}) result!:Result;}
const form=`<label>Investment amount (USD)<input type="number" min="1" max="1000000000" [(ngModel)]="amount"></label><label>Investment date (UTC)<input type="date" [min]="minDate" [max]="today" [(ngModel)]="date"></label>`;
class MarketPage {
 minDate='2022-01-01';amount=1000;date='2022-01-01';today=new Date().toISOString().slice(0,10);assets=assets;busy=false;error='';results:Result[]=[];cd=inject(ChangeDetectorRef);
 async run(selected:string[]){if(this.busy)return;this.error='';this.results=[];
 if(!Number.isFinite(this.amount)||this.amount<1||this.amount>1e9||!this.date||this.date<this.minDate||this.date>this.today){this.error='Enter a valid amount and date from '+this.minDate+' to today.';return;}
 this.busy=true;const date=this.date,amount=this.amount;try{this.results=await Promise.all(selected.map(a=>calculate(a,date,amount)));}catch(e){this.error=e instanceof Error?e.message:'Unable to load prices.';}finally{this.busy=false;this.cd.markForCheck();}}
}
@Component({imports:[FormsModule,ResultCard],template:`<p class="eyebrow">01 / SIMULATOR</p><h1>What if you invested back then?</h1><p>Travel through market history using actual daily cryptocurrency prices.</p><section class="panel"><div class="fields">`+form+`<label>Asset<select [(ngModel)]="asset" (ngModelChange)="changeAsset($event)">@for(a of assets;track a){<option>{{a}}</option>}</select></label></div><button class="primary" (click)="run([asset])" [disabled]="busy">{{busy?'Loading prices…':'Travel back in time'}}</button><p role="status">{{error}}</p></section>@for(r of results;track r.asset){<result-card [result]="r"/>}`})
export class Simulator extends MarketPage {asset='BTC'; override minDate=earliest['BTC']; changeAsset(asset:string){this.minDate=earliest[asset];if(this.date<this.minDate)this.date=this.minDate;this.results=[];this.error='';}}
@Component({imports:[FormsModule,ResultCard,CurrencyPipe],template:`<p class="eyebrow">02 / COMPARE</p><h1>Same date. Different outcomes.</h1><p>Compare three assets using the same initial investment.</p><section class="panel"><div class="fields">`+form+`</div><button class="primary" (click)="run(assets)" [disabled]="busy">{{busy?'Loading prices…':'Compare investments'}}</button><p role="status">{{error}}</p></section><div class="cards">@for(r of results;track r.asset){<result-card [result]="r"/>}</div>@if(results.length){<section class="panel"><h2>Ending value comparison</h2>@for(r of results;track r.asset){<div class="bar-row"><span>{{r.asset}} — {{r.value|currency}}</span><div class="track"><div class="bar" [style.width.%]="width(r)"></div></div></div>}</section>}`})
export class Compare extends MarketPage {width(r:Result){return 100*r.value/Math.max(...this.results.map(x=>x.value));}}