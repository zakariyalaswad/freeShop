import { Injectable, isStandalone, signal } from '@angular/core';
import { Component } from 'lucide-angular';
import { url } from 'node:inspector';

export interface Product {
	url: string;
	title: string;
	description: string;
	prix: number;
}

export interface SubCategory {
	name: string;
	products: Product[];
}

export interface TabCat {
	cat: string;
	subCategories: SubCategory[];
}

@Injectable({
	providedIn: 'root',
})
export class ServiceCats {
	injectedcard=signal<Product|null>(null);
	head=signal<string|null>(null);

	setinjectedcard(injectedcard:Product|null){
		this.injectedcard.set(injectedcard);
	}
	sethead(head:string|null){
		this.head.set(head);
	}
	close(){
		this.injectedcard.set(null);
	}
	tabcats: TabCat[] = [
		{
			cat: 'vehicule',
			subCategories: [
				{
					name: 'voiture',
					products: [
						{
							url: '/bmw1.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw2.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw3.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw4.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw5.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw6.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw7.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
						{
							url: '/bmw8.jpeg',
							title: 'BMW',
							description: '650 HP ,V8, TWINTURBO ,',
							prix: 250000,
						},
					],
				},
			],
		},
		{
			cat: 'Electronique',
			subCategories: [
				{
					name: 'Smartphones',
					products: [
						{
							url: '/smartphone1.jpeg',
							title: 'iPhone 15 Pro',
							description: 'Smartphone haut de gamme avec puce A17 Pro, caméra 48MP et écran OLED.',
							prix: 1299,
						},
						{
							url: 'smartphone2.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone3.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone4.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone5.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone6.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone8.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone9.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
						{
							url: 'smartphone10.jpeg',
							title: 'Samsung Galaxy S24',
							description: 'Écran AMOLED 120Hz, processeur Exynos dernière génération, 3 caméras.',
							prix: 999,
						},
					],
				},
				{
					name: 'PC Portables',
					products: [
						{
							url: '/pc1.jpeg',
							title: 'MacBook Air M3',
							description: 'Laptop ultra-fin avec puce Apple M3, autonomie 18h et écran Retina.',
							prix: 1599,
						},
						{
							url: '/pc2.jpeg',
							title: 'Dell XPS 13',
							description: 'Écran borderless, processeur Intel i7, 16Go RAM, SSD 512Go.',
							prix: 1399,
						},
						{
							url: '/pc3.jpeg',
							title: 'MacBook Air M3',
							description: 'Laptop ultra-fin avec puce Apple M3, autonomie 18h et écran Retina.',
							prix: 1599,
						},
						{
							url: '/pc4.jpeg',
							title: 'Dell XPS 13',
							description: 'Écran borderless, processeur Intel i7, 16Go RAM, SSD 512Go.',
							prix: 1399,
						},
						{
							url: '/pc5.jpeg',
							title: 'MacBook Air M3',
							description: 'Laptop ultra-fin avec puce Apple M3, autonomie 18h et écran Retina.',
							prix: 1599,
						},
						{
							url: '/pc6.jpeg',
							title: 'Dell XPS 13',
							description: 'Écran borderless, processeur Intel i7, 16Go RAM, SSD 512Go.',
							prix: 1399,
						},
						{
							url: '/pc7.jpeg',
							title: 'MacBook Air M3',
							description: 'Laptop ultra-fin avec puce Apple M3, autonomie 18h et écran Retina.',
							prix: 1599,
						},
						{
							url: '/pc8.jpeg',
							title: 'Dell XPS 13',
							description: 'Écran borderless, processeur Intel i7, 16Go RAM, SSD 512Go.',
							prix: 1399,
						},
						{
							url: '/pc9.jpeg',
							title: 'Dell XPS 13',
							description: 'Écran borderless, processeur Intel i7, 16Go RAM, SSD 512Go.',
							prix: 1399,
						},
					],
				},
			],
		},
		{
			cat: 'Vêtements',
			subCategories: [
				{
					name: 'T-shirts',
					products: [
						{
							url: '/t-shirt1.jpeg',
							title: 'T-shirt Nike',
							description: 'T-shirt en coton respirant avec logo Nike imprimé.',
							prix: 39,
						},
						{
							url: '/t-shirt2.jpeg',
							title: 'T-shirt Adidas',
							description: 'Coupe sportive, matière légère et résistante.',
							prix: 35,
						},
						{
							url: '/t-shirt3.jpeg',
							title: 'T-shirt Nike',
							description: 'T-shirt en coton respirant avec logo Nike imprimé.',
							prix: 39,
						},
						{
							url: '/t-shirt4.jpeg',
							title: 'T-shirt Adidas',
							description: 'Coupe sportive, matière légère et résistante.',
							prix: 35,
						},
						{
							url: '/t-shirt5.jpeg',
							title: 'T-shirt Nike',
							description: 'T-shirt en coton respirant avec logo Nike imprimé.',
							prix: 39,
						},
						{
							url: '/t-shirt6.jpeg',
							title: 'T-shirt Adidas',
							description: 'Coupe sportive, matière légère et résistante.',
							prix: 35,
						},
					],
				},
				{
					name: 'Jeans',
					products: [
						{
							url: '',
							title: 'Levi’s 501',
							description: 'Jean coupe droite intemporel, tissu denim robuste.',
							prix: 89,
						},
						{
							url: '',
							title: 'Diesel Slim Fit',
							description: 'Jean moderne ajusté, look fashion et confortable.',
							prix: 120,
						},
					],
				},
			],
		},
		{
			cat:"maison",
			subCategories:[
				{
					name:"bureau",
					products:[
						{
							url:"/bureau1.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau2.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau3.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau4.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau5.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau6.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau7.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau8.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau9.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau10.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau11.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau12.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau13.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
						{
							url:"/bureau14.jpeg",
							title:"bureau",
							description:"150x80 , mdf fdabriqué en californiya",
							prix:300,
						},
					],
				},
			],
		},
	];
	getTabCats(): TabCat[] {
		return this.tabcats;
	}
}
