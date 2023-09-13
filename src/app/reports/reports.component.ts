import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import { TableUtil } from '../doctor-appointment/tableUtil';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle: any;
  showSpinner=false;
  name:string;
  form4:FormGroup;
dropdownSettings: IDropdownSettings = {};
  // public columnData: any[]=[];
  constructor(private history: historyService,  private obj_DoctorService: DoctorService,) {
    this.form4=new FormGroup({
      ReportType: new FormControl(''),
      Location: new FormControl(''),
      From: new FormControl(''),
      To: new FormControl(''),
    })
   }

  ngOnInit(): void {
    this.dropdownSettings = {
      idField: 'key',
      textField: 'label',
    };
    this.submitButtonTitle = 'Generate Report'
     this.getFormField();
     this.userRightsData();

  }
  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  reportTypeData;
  locationData;
  userRightsData() {
    
    // let pageUrl;
   
    // pageUrl = this.router.url.split('/');
    // pageUrl = pageUrl[2];
    let obj = {};
    // if(this.router.url=="/admin/admin-details"){
    //   pageUrl="organisation"
    // }
    obj['pageUrl'] = "reports";
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }


    getFormField() {
    this.history.getSearchAdminReport().subscribe(response => {
      // 
      //     this.forms.push(response['result']);
      this.reportTypeData=response['result'][0].options
      this.locationData=response['result'][1].options
        });

    // this.forms.push([
    //   {
    //     "type": "row",
    //     "name": "",
    //     "formControlName":"",
    //     "label": "",
    //     "align": "1h",
    //     "value": "",
    //     "className": "",
    //     "childControl": [
    //       {
    //         "type": "dropdown",
    //         "name": "selectItem",
    //         "formControlName": "selectItem",
    //         "label": "Report Type*",
    //         "align": null,
    //         "value": "",
    //         "className": "col-sm-3",
    //         "options": [
    //           {
    //             key : 'AllAppointments',
    //             label: 'All Appointments',
    //           },
    //           {
    //             key: 'CompletedClinicVisits',
    //             label: 'Completed Clinic Visits',
    //           },
    //           {
    //             key: 'AllClinicVisits',
    //             label: 'All Clinic Visits',
    //           },
    //           {
    //             key: 'OnlineConsults',
    //             label: 'Online Consults',
    //           },
    //           {
    //             key: 'All Activity',
    //             label: 'AllActivity',
    //           }
    //         ]
    //       },
    //       {
    //         "type": "dropdown",
    //         "name": "departmentLocation",
    //         "formControlName": "departmentLocation",
    //         "label": "Department/ Location*",
    //         "align": null,
    //         "value": "",
    //         "className": "col-sm-3",
    //         "options": [
    //           {
    //             key: 251,
    //             label: 'Delhi',
    //           },
    //           {
    //             key: 252,
    //             label: 'Gurgaon',
    //           },
    //           {
    //             key: 253,
    //             label: 'Noida',
    //           }
    //         ]
    //       },
    //       {
    //         "type": "datetime-local",
    //         "name": "from",
    //         "formControlName": "from",
    //         "label": "From",
    //         "align": null,
    //         "value": "",
    //         "className": "col-sm-3"
    //       },
    //       {
    //         "type": "datetime-local",
    //         "name": "to",
    //         "formControlName": "to",
    //         "label": "To",
    //         "align": null,
    //         "value": "",
    //         "className": "col-sm-3"
    //       },
    //     ]
    //   },
    // ]);

  }


  exportTable(){
    TableUtil.exportTableToExcel('downloadAdminReport', 'AdminReports');
  }


  getTableData(){

  }

  columnData=[];
  rowData=[];
  showTableData = false;
  showLabelData= false;
  searchData(data){
    this.columnData = [];
    this.rowData = [];
    let obj = {};
    let dropdownKey = data.Location.map(x => {
      return x.key

    })
    obj['ReportType']=data['ReportType'];
    obj['Location']=dropdownKey;
    obj['From']=data['From'];
    obj['To']=data['To'];
    this.history.adminReport(obj).subscribe(x=>{
      if(x['result'].length == 0){
        this.showLabelData = true;
        this.showTableData = false;
      }
      else{
      this.columnData = Object.keys(x['result'][0]);
      this.rowData = x['result'];
      this.showTableData = true;
      this.showLabelData = false;
      }
    });
  }


  // columnData = [
  //   {
  //     "headername": "Date"
  //   },
  //   {
  //     "headername": "Patient ID "
  //   },
  //   {
  //     "headername": "Sl. No."
  //   },
  //   {
  //     "headername": "Patient Name"
  //   },
  //   {
  //     "headername": "Service"
  //   },
  //   {
  //     "headername": "Visit Type"
  //   },
  //   {
  //     "headername": "HCP Name"
  //   },
  //   {
  //     "headername": "Payment Mode"
  //   }, {
  //     "headername": "Fees"
  //   },
  //   {
  //     "headername": "Discount"
  //   },
  //   {
  //     "headername": "Date of Receipt"
  //   },
  //   {
  //     "headername": "Invoice No."
  //   },
  //   {
  //     "headername": "CGST"
  //   },
  //   {
  //     "headername": "SGST"
  //   },
  //   {
  //     "headername": "Total Amount"
  //   },
  //   {
  //     "headername": "Status"
  //   },
  //   {
  //     "headername": "Department/ Location"
  //   },
  //   {
  //     "headername": "Visit ID"
  //   },
  //   {
  //     "headername": "Package Name"
  //   },
  //   {
  //     "headername": "Sessions Availed"
  //   },
  //   {
  //     "headername": "Remote Session"
  //   }

  // ]
  // rowData = [
  //   {
  //     "date": "19 / 10 / 2022",
  //     "pid": "117072",
  //     "slno": 1,
  //     "pname": "Mihir",
  //     "service": " Occupational Therapy",
  //     "visittype": "casual",
  //     "hcpname": "hcp1",
  //     "paymentmode": "cash",
  //     "fees": 5000,
  //     "discount":0,
  //     "dateofreceipt": "19 / 10 / 2022",
  //     "invoiceno": "",
  //     "cgst": 0,
  //     "sgst": 0,
  //     "totalamount": 900,
  //     "status": "Completed",
  //     "department": "Delhi",
  //     "visitid": 483770,
  //     "packagename": "OT",
  //     "sessionavl": "0 0f 2",
  //     "remotesesssion": "N"
  //   },
  //   {
  //     "service": "service 1",
  //     "continua": "continua",
  //     "category": "category1",
  //     "fee": 2000,
  //     "duration": 20
  //   }
  // ]


}
