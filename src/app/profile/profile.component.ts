import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProfileTeamsComponent } from './profile-teams/profile-teams.component';

@Component({
  selector: 'app-profile',
  imports: [
    ProfileTeamsComponent
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileComponent {}
