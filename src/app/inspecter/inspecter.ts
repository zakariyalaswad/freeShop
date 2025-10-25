import { Component ,OnInit,effect,inject, signal} from '@angular/core';
import { Product, ServiceCats } from '../service-cats';
import { NgIcon } from '@ng-icons/core';
import { LucideAngularModule } from 'lucide-angular';
import { Service } from '../service/service';



@Component({
  selector: 'app-inspecter',
  standalone:true,
  imports: [LucideAngularModule,NgIcon],
  templateUrl: './inspecter.html',
  styleUrl: './inspecter.css'
})
export class Inspecter {
  constructor(public ServiceCats:ServiceCats , public service:Service) {
      effect(() => {
        console.log(service.selectedProduct());
      });
    }

}
