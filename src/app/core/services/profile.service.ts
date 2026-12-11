import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProfileTeam } from '../../shared/models/profile.model';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private http = inject(HttpClient);

  getProfileTeams() {
    return this.http.get<IProfileTeam[]>('/profile/teams');
  }

  approveToTeam(teamId: string) {
    return this.http.patch<void>(`/profile/teams/${teamId}/invitation/accept`, {});
  }
  
  rejectToTeam(teamId: string) {
    return this.http.patch<void>(`/profile/teams/${teamId}/invitation/reject`, {});
  }
}
