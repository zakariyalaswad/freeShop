import { Injectable } from '@angular/core'
import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { environment } from '../environments/environment'

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  public supabase: SupabaseClient

  constructor() {
    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseAnonKey
    )
  }
  
  async insertCategory(category: any) {
    console.log('Inserting category:', category);
    const result = await this.supabase
      .from('categorie')
      .insert(category)
      .select();
    console.log('Insert result:', result);
    return result;
  }

  async insertSubCategory(sub: any) {
    console.log('Inserting subcategory:', sub);
    const result = await this.supabase
      .from('subcategorie')
      .insert(sub)
      .select();
    console.log('Subcategory insert result:', result);
    return result;
  }

  async insertProduct(product: any) {
    return this.supabase
      .from('products')
      .insert(product)
      .select();
  }
}