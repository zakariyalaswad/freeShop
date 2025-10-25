import { Component } from '@angular/core';
import { HomeProduct } from '../home-product/home-product';
import { Navbar } from '../navbar/navbar';
import { Categorie } from '../categorie/categorie';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [HomeProduct,Navbar,Categorie],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
