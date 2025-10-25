import { Routes } from '@angular/router';
import { Panier } from './panier/panier';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./home/home').then(m => m.Home)
    },
    {
        path: 'connexion',
        loadComponent: () => import('./connexion/connexion').then(m => m.Connexion)
    },
    {
        path: 'inscription',
        loadComponent: () => import('./inscription/inscription').then(x => x.Inscription)
    },
    {
        path: 'detail',
        loadComponent:()=>import('./detail/detail').then(x=>x.Detail)
    },
    {
        path: 'categorie/:cat/:card',
        loadComponent:()=>import('./card/card').then(x=>x.Card)
    },
    {
        path: 'categorie',
        loadComponent:()=>import('./categorie/categorie').then(x=>x.Categorie)
    },
    {
        path: 'inspecter ',
        loadComponent:()=>import('./inspecter/inspecter').then(x=>x.Inspecter)
    },
    {
        path: 'categorie/:cat',
        loadComponent:()=>import('./sous-categorie/sous-categorie').then(x=>x.SousCategorie)
    },
    {
        path:'panier',
        loadComponent:()=>import('./panier/panier').then(x=>x.Panier)
    },
    {
        path:'profil',
        loadComponent:()=>import('./profil/profil').then(x=>x.Profil)
    }
];
