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
import { DynamicPopupBuilderComponent } from './dynamic-popup-builder';
import { DynamicNonPopupBuilderComponent } from './dynamic-non-popup';
import { DynamicBigPopupBuilderComponent } from './dynamic-big-popup';
import { DynamicCategoryformBuilderComponent } from '../dynamic-categoryform-builder/dynamic-categoryform-builder.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { DynamicReportSearchBuilderComponent } from './dynamic-report-search-builder.component';
import { NgSelectModule } from '@ng-select/ng-select';
// import { AngularMultiSelectModule } from 'angular2-multiselect-dropdown';

// import { NgSelectModule } from '@ng-select/ng-select';
// import { NgSelectComponent } from '@ng-select/ng-select/public-api';
// import { NgSelectModule } from '@ng-select/ng-select/esm5/lib/ng-select.module';
@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule,
    // AngularMultiSelectModule,
    NgMultiSelectDropDownModule.forRoot(),NgSelectModule],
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
    DynamicReportSearchBuilderComponent,
    DynamichistorycardsComponent,
    DynamiccardsComponent,
    AdBannerComponent,
    AdDirective,
    DynamicPopupBuilderComponent,
    DynamicNonPopupBuilderComponent,
    DynamicBigPopupBuilderComponent,
    DynamicCategoryformBuilderComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: [
    DynamicFormBuilderComponent,
    DynamicSearchBuilderComponent,
    DynamicReportSearchBuilderComponent,
    DynamicPopupBuilderComponent,
    DynamicBigPopupBuilderComponent,
    DynamicNonPopupBuilderComponent,
    DynamicCategoryformBuilderComponent,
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
