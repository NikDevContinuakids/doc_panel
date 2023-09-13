import {
  Component,
  EventEmitter,
  forwardRef,
  Inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { DoctorAppointmentDashboardComponent } from '../doctor-appointment-dashboard/doctor-appointment-dashboard.component';
import { AdService } from './dynamic-contents-files/ad.service';

@Component({
  selector: 'dynamic-history-cards',
  templateUrl: './dynamic-history-cards.component.html',
})

export class DynamichistorycardsComponent {
  @Output() onSubmit = new EventEmitter();
  @Output() openModals = new EventEmitter();
  @Input() fields: any[] = [];
  form: FormGroup;
  @Input() events = new BehaviorSubject(0);
  submitButtonTitle = 'Submit';

  public forms: any[] = [
    [
      {
        type: 'text',
        name: 'presentconcerns',
        formControlName: 'presentconcerns',
        label: 'Present Concerns',
        align: null,
        value: '',
        className: '',
        path: '',
      },
      {
        type: 'text',
        name: 'informedby',
        formControlName: 'informedby',
        label: 'Informed By',
        align: null,
        value: '',
        className: '',
        path: '',
      },
      {
        type: 'text',
        name: 'concernnoticeAge',
        formControlName: 'concernnoticeAge',
        label: 'Age at which concern first noticed',
        align: null,
        value: '',
        className: '',
        path: '',
      },
    ],
  ];

  constructor(private adService: AdService,
    @Inject(forwardRef(() => DoctorAppointmentDashboardComponent)) private accordion: DoctorAppointmentDashboardComponent, ) {}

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

  addModelHeader(headerName,id) {
    debugger;
   let obj={}
   obj['headerName']=headerName
   obj['id']=id
    this.openModals.emit(obj);
  }
  viewParticular(){
    document.getElementById('viewparticularData').click()
  }
}
