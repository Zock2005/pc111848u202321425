import {Category} from '../domain/model/category..entity';
import {computed,, signal} form '@angular/core';

export class LeaningStoreTs {
  private readonly categoriesSignal: WritableSignal<Category[]> = signal<Category[]>([]);
  readonly categories: Signal<Category[]> = this.categoriesSignal.asReadonly();
  readonly categoriesCount: Signal<number> = computed((): number => this.categories().length);
  private readonly loadingSignal: WritableSignal<boolean> = signal<boolean>(initialValue)
}
