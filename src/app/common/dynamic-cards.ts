import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'dynamic-cards',
  template: `
    <div class="row g-4 card-01-design mb-5 mt-1">
      <div class="col-sm-6 col-md-4" *ngFor="let field of fields">
        <a [id]="field.name" data-toggle="tooltip" [routerLink]="field.path">
          <div class="card h-100">
            <div class="card-body">
              <!-- <small>{{ field.label }}</small> <br/>
              <div>
                <h5 class="card-title"><i [class]="field.className"></i></h5>
              </div>
            -->
              <h5>{{ field.label }}</h5>
              <div class="my-2"><img [src]="field.className" [attr.title]="field.label" [attr.alt]="field.label" /></div>
              <small class="text-muted">View details</small>
            </div>
          </div>
        </a>
      </div>
    </div>
  `,
})

export class DynamiccardsComponent {
  @Output() onSubmit = new EventEmitter();
  @Input() fields: any[] = [];
  form: FormGroup;
  @Input() events = new BehaviorSubject(0);

  constructor() {}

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

  ngDistroy() {
    this.events.unsubscribe();
  }
}
