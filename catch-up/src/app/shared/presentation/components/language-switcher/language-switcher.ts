import { Component } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {MatButtonToggle} from '@angular/material/button-toggle';

@Component({
  selector: 'app-language-switcher',
  imports: [
    MatButtonToggle
  ],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
})
export class LanguageSwitcher {
  currentLang: string = 'en';
  languages: string[] = ['en', 'es'];
}

constructor(private translate: TranslateService) {
  this.currentLang = this.translate.getCurrentLang();
}

useLanguage(language: string) : void {
  this.translate.use(language);
}
