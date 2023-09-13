import {
    Component,
    DebugElement,
    EventEmitter,
    Input,
    Output,
  } from '@angular/core';
  import { FormControl, FormGroup, Validators } from '@angular/forms';
  import { BehaviorSubject } from 'rxjs';
import { historyService } from './services/history.service';

  @Component({
    selector: 'dynamic-reportsearch-builder',
    template: `
      <form
        (ngSubmit)="searchData($event)"
        [formGroup]="form"
        class="form-horizontal"
      >
        <div class="col-12">
          <div class="card mb-4 rounded-3 shadow-sm p-0">
            <div class="card-header py-2 bg-light">
              <h6
                class="my-0 fw-normal arrowicons"
                data-bs-toggle="collapse"
                data-bs-target="#collapseSearchbox"
                aria-expanded="true"
                aria-controls="collapseSearchbox"
              style="cursor: pointer;">
                Search
              </h6>
            </div>
            <div class="card-body collapse show" id="collapseSearchbox">
              <div class="row">
                <div *ngFor="let field of fields" [class]=field.className>
                  <field-builder [field]="field" [form]="form"></field-builder>
                </div>

                <div class="col-md-2 mt-3">
                  <div class="searchbuttons">
                    <button type="submit" class="btn btn-primary me-2">Search</button>
                    <button type="Reset" class="btn btn-danger">Reset</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    `,
  })
  export class DynamicReportSearchBuilderComponent {
    @Output() onSubmit = new EventEmitter();
    @Input() fields: any[] = [];
    form: FormGroup;
    @Input() events = new BehaviorSubject(0);

    constructor(private history: historyService) {}

    ngOnInit() {
      const fieldsCtrls = {};
      for (const f of this.fields) {
        if (f.type !== 'checkbox') {
          fieldsCtrls[f.name] = new FormControl(
            f.value || '',
            this.bindValidations(f.validations || [])
          );
        } else {
          const opts = {};
          for (const opt of f.options) {
            opts[opt.key] = new FormControl(opt.value);
          }
          fieldsCtrls[f.name] = new FormGroup(opts);
        }
      }

      this.form = new FormGroup(fieldsCtrls);
      this.events.subscribe((data) => {
        this.form.patchValue({});
      });
    }

    bindValidations(validations: any) {
      if (validations.length > 0) {
        const validList = [];
        validations.forEach((valid) => {
          validList.push(valid.validator);
        });
        return Validators.compose(validList);
      }
      return null;
    }

    searchData(event: Event) {
      
      event.preventDefault();
      event.stopPropagation();
      if (this.form.valid) {
        this.onSubmit.emit(this.form.value);
      } else {
        this.validateAllFormFields(this.form);
      }
    }

    validateAllFormFields(formGroup: FormGroup) {
      Object.keys(formGroup.controls).forEach((field) => {
        const control = formGroup.get(field);
        control.markAsTouched({ onlySelf: true });
      });
    }

    ngDistroy() {
      this.events.unsubscribe();
    }
  }
