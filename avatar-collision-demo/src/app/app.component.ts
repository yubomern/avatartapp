import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApprComponent } from './appr/appr.component';
import { ApptestComponent } from './apptest/apptest.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,ApprComponent,ApptestComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'avatar-collision-demo';
}
