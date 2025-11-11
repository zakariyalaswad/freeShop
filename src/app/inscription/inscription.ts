import { Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common'
import { SupabaseService } from '../core/supabase.service'
import { Router } from '@angular/router'
import { Service } from '../service/service'

@Component({
	selector: 'app-inscription',
	standalone: true,
	imports: [CommonModule, FormsModule, RouterLink],
	templateUrl: './inscription.html',
	styleUrls: ['./inscription.css'],
})
export class Inscription {
	nom = ''
	prenom = ''
	date = ''
	email = ''
	password = ''
	loading = false
	message = ''

	constructor(private supabaseService: SupabaseService,private router:Router,private service:Service) { }

	async onInscription() {
		this.loading = true
		this.message = ''

		try {
			const meta = {
				nom: this.nom,
				prenom: this.prenom,
				date_naissance: this.date,
			}

			const { data, error } = await this.supabaseService.supabase.auth.signUp({
				email: this.email,
				password: this.password,
				options: { data: meta },
			})

			if (error) throw error
			if (!data.user) throw new Error("Signup échoué")

			this.message = '✅ Compte créé avec succès ! Vérifie ton email.'
			this.service.login.set(true);
			const { data: users, error: usersError } = await this.supabaseService.supabase
				.from('users')
				.insert({   
					id:data.user.id,
					first_name: this.nom,
					last_name: this.prenom,
					email: this.email,
					birthday:this.date,
					password:this.password,
				})

			if (usersError) console.error("Erreur insertion user:", usersError.message)
			else console.log("User ajouté dans la table:", users)
			if(this.service.login()){
				this.router.navigate(['']);
			}
		} catch (err: any) {
			this.message = `❌ ${err.message}`
		} finally {
			this.loading = false
		}
	}
}
