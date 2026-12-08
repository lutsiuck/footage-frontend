import { MembershipStatuses } from "../enums/membership-statuses.enum";
import { TournamentStatusesEnum } from "../enums/tournament-statuses.enum";
import { TournamentTypes } from "../enums/tournament-types.enum";

export interface ITeamQuery {
  items: ITeam[];
  total: number;
  limit: number;
  offset: number;
}

export interface ITeam {
  [x: string]: any;
  id?: string;
  logo_url?: string;
  name: string;
  city?: string;
  status?: MembershipStatuses;
  created_by?: string;
  created_at?: string;
  team_members?: ITeamMembers[];
}

export interface ITeamUpdate  extends Pick<ITeam, 'name' | 'city'>  {
  logo?: File | null;
}

export interface ITeamMembers {
  id: string;
  team_id: string;
  user_id: string,
  name: string,
  avatar_url?: string,
  role?: string
  status?: MembershipStatuses
}