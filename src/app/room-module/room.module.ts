import { NgModule } from "@angular/core";
import { DynamicFormBuilderModule } from "../common/dynamic-form-builder.module";
import { DynamicSearchBuilderComponent } from "../common/dynamic-search-builder.component";
import { SharedModule } from "../common/shared.module";
import { RoomComponent } from "./room-details/room.component";
import { RoomRegistrationComponent } from "./room-registration/room-registration.component";
import { RoomRoutingModule } from "./room-routing.module";

@NgModule({
  declarations: [RoomComponent, RoomRegistrationComponent],
  imports:[RoomRoutingModule, SharedModule],
  exports:[SharedModule],
  providers:[],
})

export class RoomModule {}
