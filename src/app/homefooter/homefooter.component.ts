import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-homefooter',
  standalone: true,
  imports: [MatIcon],
  templateUrl: './homefooter.component.html',
  styleUrl: './homefooter.component.css'
})
export class HomeFooterComponent {
  showDropdown = false;

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
    
  }
}
