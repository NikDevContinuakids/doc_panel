import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SharedModule } from "../common/shared.module";
import { RoomComponent } from "./room-details/room.component";
import { RoomRegistrationComponent } from "./room-registration/room-registration.component";

const routes : Routes  = [
  { path: '', redirectTo: 'room-details', pathMatch:'full'},
  { path: 'room-details', component: RoomComponent },
  { path: 'room-registration', component: RoomRegistrationComponent }
];

@NgModule({
  imports:[RouterModule.forChild(routes)],
  exports:[RouterModule, CommonModule]
})

export class RoomRoutingModule {}
