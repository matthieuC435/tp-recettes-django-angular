import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from './api-service';
import { Recipe, RecipeInput } from '../models/recipe';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecipesService {

  private apiService = inject(ApiService);
  listRecipes = signal<Recipe[]>([]);

  constructor() {
    this.initListRecipes();
  }

  initListRecipes() {
    this.apiService.getAllRecipes().subscribe({
      next: (result: Recipe[]) => {
        for (let i = 0; i < 20; i++) {
          this.listRecipes.update(values => [...values, result[i]]);
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  getListRecipes() {
    return this.listRecipes().sort((a, b) => b.rating - a.rating);
  }

  getRecipe(name: string) {
    return this.apiService.getRecipeByName(name);
  }

  addRecipe(recipe: RecipeInput) {
    return this.apiService.addRecipe(recipe).pipe(
      tap((created) => this.listRecipes.update(values => [...values, created])),
    );
  }

  editRecipe(originalName: string, recipe: RecipeInput) {
    return this.apiService.modifyRecipe(originalName, recipe).pipe(
      tap((updated) =>
        this.listRecipes.update(values => values.map(r => (r.id === updated.id ? updated : r))),
      ),
    );
  }

  deleteRecipe(name: string) {
    return this.apiService.deleteRecipe(name).pipe(
      tap(() =>
        this.listRecipes.update(values =>
          values.filter(r => r.recipe_title.toLowerCase() !== name.toLowerCase()),
        ),
      ),
    );
  }
}
