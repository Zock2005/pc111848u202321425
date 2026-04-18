import { Component,signal } from '@angular/core';
import { DeveloperRegistation } from './greetings/presentation/components/developer-registation/developer-registation';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    DeveloperRegistation
  ],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hello-angular-developer');
  public firstName:string = "";
  public lastName:string = "";
}

public updateRegisteredDeveloperInfo(developer: { firstName: string, lastName: string}) {
  this.firstName = developer.firstName;
  this.lastName = developer.lastName;
}

