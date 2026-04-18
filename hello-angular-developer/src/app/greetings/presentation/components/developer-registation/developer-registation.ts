import { Component, EventEmitter, Output, signal, WritableSignal } from '@angular/core';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-developer-registation',
  imports: [],
  templateUrl: './developer-registation.html',
  styleUrl: './developer-registation.css',
})
export class DeveloperRegistation {
  firstName: WritableSignal<string> = signal<string>(initialValue: '');
  lastname: WritableSignal<string> = signal<string>(initialValue: '');
  IsFormValid: Signal<boolean> = computed(() : boolean => this.firstName().trim().length >= 2
    && this.lastname().trim().length >= 2);
  @Output() public developerRegistation: EventEmitter<DeveloperRegistation> = new EventEmitter<{ firstName: string, lastName: };
  @Output() public registrationDeferred: EventEmitter<void> = new EventEmitter<void>();

  public submitRegistrationReques(): void {
    if (this.IsFormValid()) {
      this.developerRegistered.emit({ firstName: this.firstName(), lastName: this.lastname() });
      this.clearFields();
    }
  }
}
