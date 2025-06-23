import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ THIS is required for routerLink

@Component({
  selector: 'app-header',
  standalone: true, // ✅ make sure you mark this as standalone
  imports: [RouterModule], // ✅ add RouterModule here
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {}
