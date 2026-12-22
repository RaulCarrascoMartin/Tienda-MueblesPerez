import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api';
import { AutonomousCommunity, AutonomousCommunityUpdate } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class AutonomousCommunitiesService {
  private readonly http = inject(HttpClient);

  getAutonomousCommunities(): HttpResourceRef<AutonomousCommunity[] | undefined> {
    return httpResource<AutonomousCommunity[]>(() => apiUrl('autonomous-communities'));
  }

  getAutonomousCommunity(code: Signal<string>): HttpResourceRef<AutonomousCommunity | undefined> {
    return httpResource<AutonomousCommunity>(() => apiUrl('autonomous-communities', code()));
  }

  createAutonomousCommunity(community: AutonomousCommunity): Observable<AutonomousCommunity> {
    return this.http.post<AutonomousCommunity>(apiUrl('autonomous-communities'), community);
  }

  updateAutonomousCommunity(code: string, community: AutonomousCommunityUpdate): Observable<AutonomousCommunity> {
    return this.http.put<AutonomousCommunity>(apiUrl('autonomous-communities', code), community);
  }

  deleteAutonomousCommunity(code: string): Observable<void> {
    return this.http.delete<void>(apiUrl('autonomous-communities', code));
  }
}
