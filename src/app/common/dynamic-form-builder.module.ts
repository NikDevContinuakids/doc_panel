import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CheckboxComponent } from "./atom/checkbox";
import { DataListComponent } from "./atom/datalist";
import { DropDownComponent } from "./atom/dropdown";
import { RadioButtonComponent } from "./atom/radio";
import { TextareaComponent } from "./atom/textarea";
import { TextboxComponent } from "./atom/textbox";
import { DynamicFormBuilderComponent } from "./dynamic-form-builder.component";
import { DynamicSearchBuilderComponent } from "./dynamic-search-builder.component";
import { fieldBuildercomponent } from "./field-builder.component";

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  declarations: [
    DynamicFormBuilderComponent,
    fieldBuildercomponent,
    TextboxComponent,
    TextareaComponent,
    DataListComponent,
    CheckboxComponent,
    RadioButtonComponent,
    DropDownComponent,
    DynamicSearchBuilderComponent
  ],
  exports: [DynamicFormBuilderComponent, DynamicSearchBuilderComponent],
  providers: []
})

export class DynamicFormBuilderModule {}
