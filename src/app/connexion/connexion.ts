import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { SupabaseService } from '../core/supabase.service';
import { Router } from '@angular/router';
import { Service } from '../service/service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {

  constructor(private supabaseService: SupabaseService, private router: Router, protected service: Service) {

  }
  email: string = '';
  password: string = '';
  isloading = false;
  message = '';
  async onConnection() {
    this.isloading = true;
    try {
      const { data, error } = await this.supabaseService.supabase.auth.signInWithPassword({
        email: this.email,
        password: this.password,
      })
      if (error) throw error
      if (!data.user) throw new Error("vous n'avez pas un compte")
      this.message = "Welcome Back"
      this.router.navigate([''])
      this.service.login.set(true)

    }
    catch (err: any) {
      this.message = `❌${err.message}`
    }
    finally {
      this.isloading = false;
    }

  }

}
