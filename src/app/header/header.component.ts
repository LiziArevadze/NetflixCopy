import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatOption, MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIcon, MatSelect, MatOption,CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  selectedLanguage: string = 'English';
  languages: string[] = ['English', 'Georgian'];

  toggleDropdown() {
    // Toggle dropdown logic can be added here
  }

  selectLanguage(language: string) {
    this.selectedLanguage = language;
    console.log('Selected language:', this.selectedLanguage);
    // Additional logic can be added here, such as updating translations or triggering language-specific actions
  }
}