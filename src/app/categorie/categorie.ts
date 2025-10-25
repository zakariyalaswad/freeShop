import { Component,OnInit } from '@angular/core';
import { ServiceCats,TabCat } from '../service-cats';
import { LucideAngularModule } from "lucide-angular";
import { NgIcon } from "@ng-icons/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-categorie',
  standalone:true,
  imports: [LucideAngularModule, NgIcon, RouterLink],
  templateUrl: './categorie.html',
  styleUrl: './categorie.css'
})
export class Categorie{
  tabcats:TabCat[]=[];
  constructor(public serviceCats:ServiceCats){
  }
  ngOnInit(){
    this.tabcats=this.serviceCats.getTabCats();
  }
}
