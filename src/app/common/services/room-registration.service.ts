import { Injectable } from "@angular/core";
import { RoomRegistrationConstants } from "../constants/room-registration.constants";
import { ApiService } from "./api.service";

@Injectable({
    providedIn: 'root'
  })

  export class RoomregistrationService {
    constructor(private apiService: ApiService){}

    public submitData(data: any):any{
        return this.apiService.post(RoomRegistrationConstants.API.submitData, data);
    }
    public getOrganisation():any {
        return this.apiService.get(RoomRegistrationConstants.API.getOrganisation);
      }
      public getClinic():any {
        return this.apiService.get(RoomRegistrationConstants.API.getClinic);
      }
    public getFloor(): any {
        return this.apiService.get(RoomRegistrationConstants.API.getFloor);
      }
      public getRoomForm(): any {
        return this.apiService.get(RoomRegistrationConstants.API.getRoomForm);
      }
      public getSearchRoomForm(): any {
        return this.apiService.get(RoomRegistrationConstants.API.getSearchRoomForm);
      }
      public getRoomSearchDtls(data: any): any {
        return this.apiService.post(RoomRegistrationConstants.API.getRoomSearchDtls, data);
      }
      public DeleteRoom(data: any): any {
        return this.apiService.post(RoomRegistrationConstants.API.DeleteRoom, data);
      }
      public getRoomEditForm(data: any): any {
        return this.apiService.post(RoomRegistrationConstants.API.getRoomEditForm, data);
      }
}
