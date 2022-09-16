import { Injectable } from '@angular/core';
import { RoomConstants } from '../constants/room.constants';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  constructor(private apiService: ApiService) {}

  public submitData(data: any): any {
    return this.apiService.post(RoomConstants.API.submitData, data);
  }

  public getRoomDetails(): any {
    return this.apiService.get(RoomConstants.API.getRoomDetails);
  }

  public deleteClinic(request: any): any {
    return this.apiService.post(RoomConstants.API.deleteClinic, request);
  }
}
