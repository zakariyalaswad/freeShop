import { Component, inject } from '@angular/core';
import { SupabaseService } from '../core/supabase.service';
import { ServiceCats, TabCat } from '../service-cats';

@Component({
  selector: 'app-ajout-prod',
  imports: [],
  templateUrl: './ajout-prod.html',
  styleUrl: './ajout-prod.css',
})
export class AjoutProd {

  private supabase = inject(SupabaseService);
  private serviceCats = inject(ServiceCats);

  tabcats: TabCat[] = [];

  ngOnInit() {
    this.tabcats = this.serviceCats.getTabCats();
  }

  async seedData() {
    console.log('🌱 Starting database seeding...');
    
    for (const cat of this.tabcats) {
      console.log(`\n📁 Processing category: ${cat.cat}`);
      
      // Try to get existing category first
      let categoryId: string;
      const { data: existingCat, error: fetchError } = await this.supabase.supabase
        .from('categorie')
        .select('*')
        .eq('name', cat.cat)
        .single();
      
      if (existingCat) {
        // Category already exists, use it
        categoryId = existingCat.name || existingCat.id;
        console.log(`✅ Using existing category "${cat.cat}" with ID: ${categoryId}`);
      } else {
        // Category doesn't exist, create it
        const { data: catData, error: catError } = await this.supabase.insertCategory({ name: cat.cat });
        
        if (catError) {
          console.error('❌ Category error:', catError);
          continue;
        }

        if (!catData || catData.length === 0) {
          console.error('❌ Category: no data returned');
          continue;
        }

        const categoryRecord = catData[0] as any;
        categoryId = categoryRecord.name || categoryRecord.id;
        console.log(`✅ Category "${cat.cat}" created with ID: ${categoryId}`);
      }

      if (!categoryId) {
        console.error('❌ Category: no ID found');
        continue;
      }

      for (const sub of cat.subCategories) {
        console.log(`  📂 Processing subcategory: ${sub.name}`);
        
        // Check if subcategory already exists
        const { data: existingSub } = await this.supabase.supabase
          .from('subcategorie')
          .select('*')
          .eq('name', sub.name)
          .eq('categorie', categoryId)
          .single();
        
        let subId: string;
        
        if (existingSub) {
          subId = existingSub.name || existingSub.id;
          console.log(`  ✅ Using existing subcategory "${sub.name}" with ID: ${subId}`);
        } else {
          const { data: subData, error: subError } = await this.supabase.insertSubCategory({
            name: sub.name,
            categorie: categoryId,
          });

          if (subError) {
            console.error('  ❌ Subcategory error:', subError);
            console.error('     Tried to use category ID:', categoryId);
            continue;
          }

          if (!subData || subData.length === 0) {
            console.error('  ❌ Subcategory: no data returned');
            continue;
          }

          const subRecord = subData[0] as any;
          subId = subRecord.name || subRecord.id;
          console.log(`  ✅ Subcategory "${sub.name}" created with ID: ${subId}`);
        }

        if (!subId) {
          console.error('  ❌ Subcategory: no ID found');
          continue;
        }

        for (const prod of sub.products) {
          // Check if product already exists
          const { data: existingProd } = await this.supabase.supabase
            .from('products')
            .select('*')
            .eq('title', prod.title)
            .eq('subcategorie', subId)
            .eq('url', prod.url)
            .single();
          
          if (existingProd) {
            console.log(`    ⏭️  Product "${prod.title}" already exists, skipping`);
            continue;
          }

          const { error: prodError } = await this.supabase.insertProduct({
            title: prod.title,
            description: prod.description,
            url: prod.url,
            prix: prod.prix,
            subcategorie: subId,
          });

          if (prodError) {
            console.error('    ❌ Product error:', prodError);
            console.error('       Tried to use subcategory ID:', subId);
          } else {
            console.log(`    ✅ Product "${prod.title}" created`);
          }
        }
      }
    }

    console.log('\n🎉 ✅ كل الداتا تزرعت بنجاح');
  }

}
