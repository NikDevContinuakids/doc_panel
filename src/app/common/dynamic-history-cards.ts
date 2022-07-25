import { Component, DebugElement, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { BehaviorSubject } from "rxjs";

@Component({
  selector: "dynamic-history-cards",
  template: `
    <form>
    <div class="row row-cols-1 row-cols-md-4 g-4 card-01-design mb-5 mt-2">
      <div class="col" *ngFor="let field of fields">
      <a [id]="field.name"  data-toggle="tooltip" [href]="field.path">
       <div class="card">
         <div class="card-body">
          <small>{{field.label}}</small> <br>
          <div><h5 class="card-title"><i [class]="field.className"></i></h5></div>
          <small class="text-muted">Add details</small>
         </div>
       </div>
       </a>
     </div>
</div>
</form>
  `,
})

// <div class="row">
// <div *ngFor="let field of fields" [class]="field.className">
//   <div class="mb-3">
//   <a [id]="field.name"  data-toggle="tooltip"
//   [href]="field.path">
//   <div class="card">
//     <div class="card-body text-center">
// <span [title]="field.label">{{field.label}}</span>
//     </div>
//   </div>
//   </a>
// </div>
// </div>
// </div>

export class DynamichistorycardsComponent {
  @Output() onSubmit = new EventEmitter();
  @Input() fields: any[] = [];
  form: FormGroup;
  @Input() events = new BehaviorSubject(0);

  constructor() { }

  ngOnInit() {
    const fieldsCtrls = {};
    for (const f of this.fields) {
      if (f.type !== "checkbox") {
        fieldsCtrls[f.name] = new FormControl(
          f.value || "",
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
      this.form.patchValue({
      });
    });
  }

  bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      validations.forEach(valid => {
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
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      control.markAsTouched({ onlySelf: true });
    });
  }

  ngDistroy() {
    this.events.unsubscribe();
  }
}


