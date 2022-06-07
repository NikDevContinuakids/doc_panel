import { Component, OnInit } from '@angular/core';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-doctor-registration',
  templateUrl: './doctor-registration.component.html',
  styleUrls: ['./doctor-registration.component.scss']
})
export class DoctorRegistrationComponent implements OnInit {
  public forms: any[] = [];

  constructor( private orgService: OrganisationService) {}

  ngOnInit(): void {
    this.getFields();
  }

  getFields() {
    this.forms.push(
      [
        {
          type: 'row',
          name: '',
          label: '',
          value: '',
          validations: [],
          align: '1h',
          formControlName:'',
          multiline: false,
          childControl: [
            {
              type: 'text',
              name: 'FirstName',
              label: 'First Name',
              value: '',
              validations: [
                {
                  name: 'required',
                  pattern: '',
                  message: 'Name Required',
                },
              ],
              align: null,
              formControlName:'FirstName',
              multiline: false,
              className: 'col-sm-6',
            },
            {
              type: 'text',
              name: 'LastName',
              label: 'Last Name',
              value: '',
              validations: [
                {
                  name: 'required',
                  pattern: '',
                  message: 'Name Required',
                },
              ],
              align: null,
              formControlName:'LastName',
              multiline: false,
              className: 'col-sm-6'
            }
          ]
        },
        // {
        //   type: 'text',
        //   name: 'fullName',
        //   label: 'Full Name',
        //   value: '',
        //   validations: [
        //     {
        //       name: 'required',
        //       pattern: '',
        //       message: 'Name Required',
        //     },
        //   ],
        //   align: null,
        //   formControlName:'fullName',
        //   multiline: false
        // },
        {
          type: 'datalist',
          name: 'status',
          label: 'Status',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          formControlName:'status',
          className: 'col-sm-3',
          options: [
            {
              "ID": 1,
              "Name": "Active"
            },
            {
              "ID": 2,
              "Name": "Inactive"
            }
          ],
          multiline: false
        },
        {
          type: 'text',
          name: 'consultfeeinr',
          label: 'Online Consult Fee (INR)',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          align: null,
          formControlName:'consultfeeinr',
          multiline: false
        },
        {
          type: 'text',
          name: 'consultfeeusd',
          label: 'Online Consult Fee (USD)',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          align: null,
          formControlName:'consultfeeusd',
          multiline: false
        },
        {
          type: 'text',
          name: 'visitfeeinr',
          label: 'Clinic Visit Fee (INR)',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          align: null,
          formControlName:'visitfeeinr',
          multiline: false
        },
        {
          type: 'text',
          name: 'visitfeeusd',
          label: 'Clinic Visit Fee (USD)',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          align: null,
          formControlName:'visitfeeusd',
          multiline: false
        }
      ]
    );
  }

  SubmitData(data) {
    console.log(data);
    // this.orgService.submitData(data).subscribe(response => {
    //   alert(response.data.OrgId + ' : ' + response.msg);
    // });
  }
}
