import { Component, inject } from '@angular/core';
import { ServiceCats, TabCat } from '../service-cats';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { Navbar } from "../navbar/navbar";
import { RouterLink } from "@angular/router";



@Component({
  selector: 'app-sous-categorie',
  imports: [Navbar, RouterLink],
  templateUrl: './sous-categorie.html',
  styleUrl: './sous-categorie.css'
})
export class SousCategorie {
  tabcat:TabCat[]=[];
  private route=inject(ActivatedRoute)
  cat = toSignal(this.route.paramMap.pipe(map(p=>p.get('cat'))))
  constructor(public servicecats:ServiceCats){
    console.log(this.cat());
  }
  ngOnInit(){
    this.tabcat=this.servicecats.tabcats
  }

}
