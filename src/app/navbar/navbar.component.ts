import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  empDropdownOpen = false;
  searchText = '';

 

  toggleEmployees(e?: Event) {
    if (e) { e.preventDefault(); }
    this.empDropdownOpen = !this.empDropdownOpen;
  }

  // simple search handler (customize as needed)
  search() {
    // example: send to a search handler or service
    console.log('Searching for:', this.searchText);
    // optionally navigate to a 'features' or 'search' view:
    // this.nav.navigateTo('features');
  }
}
