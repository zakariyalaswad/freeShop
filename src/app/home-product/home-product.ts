import { Component,OnInit } from '@angular/core';
import { ServiceCats,TabCat } from '../service-cats';
@Component({
  selector: 'app-home-product',
  imports: [],
  templateUrl: './home-product.html',
  styleUrl: './home-product.css'
})
export class HomeProduct {
  tabcats:TabCat[]=[]
  constructor(private servicecats:ServiceCats){
    
  }
  ngOnInit(){
    this.tabcats=this.servicecats.getTabCats();
  }

}
