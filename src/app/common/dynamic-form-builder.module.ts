import { CommonModule } from '@angular/common';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  NgModule,
  NO_ERRORS_SCHEMA,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CheckboxComponent } from './atom/checkbox';
import { DataListComponent } from './atom/datalist';
import { DropDownComponent } from './atom/dropdown';
import { RadioButtonComponent } from './atom/radio';
import { TextareaComponent } from './atom/textarea';
import { TextboxComponent } from './atom/textbox';
import { DynamicFormBuilderComponent } from './dynamic-form-builder.component';
import { DynamicSearchBuilderComponent } from './dynamic-search-builder.component';
import { fieldBuildercomponent } from './field-builder.component';
import { DynamichistorycardsComponent } from './dynamic-history-cards';
import { DateComponent } from './atom/date';
import { DynamiccardsComponent } from './dynamic-cards';
import { AdBannerComponent } from './dynamic-contents-files/ad-banner.component';
import { AdService } from './dynamic-contents-files/ad.service';
import { AdDirective } from './dynamic-contents-files/ad.directive';
@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  declarations: [
    fieldBuildercomponent,
    TextboxComponent,
    TextareaComponent,
    DataListComponent,
    CheckboxComponent,
    RadioButtonComponent,
    DropDownComponent,
    DateComponent,
    DynamicFormBuilderComponent,
    DynamicSearchBuilderComponent,
    DynamichistorycardsComponent,
    DynamiccardsComponent,
    AdBannerComponent,
    AdDirective,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: [
    DynamicFormBuilderComponent,
    DynamicSearchBuilderComponent,
    DynamichistorycardsComponent,
    DynamiccardsComponent,
    CommonModule,
    RouterModule,
    AdBannerComponent,
    AdDirective,
  ],
  providers: [AdService],
})
export class DynamicFormBuilderModule {}
