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