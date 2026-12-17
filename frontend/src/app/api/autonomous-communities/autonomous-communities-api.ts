import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from '../api';
import { AutonomousCommunity } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class AutonomousCommunitiesApi {
  getAutonomousCommunities(): HttpResourceRef<AutonomousCommunity[] | undefined> {
    return httpResource<AutonomousCommunity[]>(() => apiUrl('autonomous-communities'));
  }
}
