import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { ProfileService } from '../../core/services/profile.service';
import { IProfileTeam } from '../../shared/models/profile.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MembershipStatuses } from '../../shared/enums/membership-statuses.enum';
import { TeamService } from '../../core/services/team.service';
import { switchMap } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { IUser } from '../../shared/models/user.model';

@Component({
  selector: 'app-profile-teams',
  imports: [
    RouterLink,
    ButtonComponent
  ],
  templateUrl: './profile-teams.component.html',
  styleUrl: './profile-teams.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileTeamsComponent implements OnInit {
  profileService = inject(ProfileService);
  teamService = inject(TeamService);
  authService = inject(AuthService);
  destroyRef = inject(DestroyRef);

  membershipStatusesEnum = MembershipStatuses;

  teams = signal<IProfileTeam[]>([]);
  user = signal<IUser | null>(null);

  ngOnInit() {
    this.user.set(this.authService.currentUser.value);
    this.profileService.getProfileTeams()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res: IProfileTeam[]) => {
        this.teams.set(res || []);
      });
  }

  leaveTeam(teamId: string) {
    this.teamService.leaveTeam(teamId, this.user()?.id!)
      .pipe(
        switchMap(() => this.profileService.getProfileTeams()),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((res: IProfileTeam[]) => {
        this.teams.set(res || []);
      });
  }

  approveToTeam(teamId: string) {
    this.profileService.approveToTeam(teamId)
      .pipe(
        switchMap(() => this.profileService.getProfileTeams()),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((res: IProfileTeam[]) => {
        this.teams.set(res || []);
      });
  }

  rejectTeam(teamId: string) {
    this.profileService.rejectToTeam(teamId)
      .pipe(
        switchMap(() => this.profileService.getProfileTeams()),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((res: IProfileTeam[]) => {
        this.teams.set(res || []);
      });
  }

}
