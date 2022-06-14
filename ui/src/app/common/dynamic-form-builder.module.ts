import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CheckboxComponent } from "./atom/checkbox";
import { DataListComponent } from "./atom/datalist";
import { DropDownComponent } from "./atom/dropdown";
import { RadioButtonComponent } from "./atom/radio";
import { TextareaComponent } from "./atom/textarea";
import { TextboxComponent } from "./atom/textbox";
import { DynamicFormBuilderComponent } from "./dynamic-form-builder.component";
import { fieldBuildercomponent } from "./field-builder.component";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, NgbModule],
  declarations: [
    DynamicFormBuilderComponent,
    fieldBuildercomponent,
    TextboxComponent,
    TextareaComponent,
    DataListComponent,
    CheckboxComponent,
    RadioButtonComponent,
    DropDownComponent
  ],
  exports: [DynamicFormBuilderComponent],
  providers: []
})

export class DynamicFormBuilderModule {
  constructor() {
  }
}
