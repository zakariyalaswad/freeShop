import { Component, OnInit, inject, effect } from '@angular/core';
import { ServiceCats, TabCat, Product } from '../service-cats';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { Service } from '../service/service';
import { Inspecter } from "../inspecter/inspecter";
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Navbar } from '../navbar/navbar';


@Component({
	selector: 'app-card',
	standalone: true,
	imports: [Inspecter, Navbar],
	templateUrl: './card.html',
	styleUrl: './card.css'
})
export class Card implements OnInit {
	Cardcat: string = "PC Portables";
	tabcats: TabCat[] = []
	private route=inject(ActivatedRoute);
	cat=toSignal(this.route.paramMap.pipe(map(p=>p.get('card'))));
	constructor(public servicecats: ServiceCats, public service: Service) {
	}
	ngOnInit() {
		this.tabcats = this.servicecats.getTabCats();
	}
	inspectProduct(item: Product) {
		this.service.setmsg(item);
	}


}
