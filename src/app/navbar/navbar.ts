import { Component,OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { NgIcon, provideIcons } from "@ng-icons/core";
import { ServiceCats,TabCat } from '../service-cats';
import { lucideShieldUser, lucideUser, lucideStore, lucideShoppingCart } from '@ng-icons/lucide';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, NgIcon],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  providers: [
    provideIcons({
      lucideUser,
      lucideStore,
      lucideShieldUser,
      lucideShoppingCart
    })
  ]
})
export class Navbar implements OnInit {
  isadmin:boolean=true;
  islogin:boolean=true;
  tabcats:TabCat[]=[]
  constructor(private serviceCats:ServiceCats){}
  ngOnInit(){
    this.tabcats=this.serviceCats.getTabCats();
  }
}
