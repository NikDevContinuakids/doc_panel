import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { DoctorService } from '../common/services/doctor.service';
import { historyService } from '../common/services/history.service';
import { TableUtil } from '../doctor-appointment/tableUtil';

@Component({
  selector: 'app-collection-report',
  templateUrl: './collection-report.component.html',
  styleUrls: ['./collection-report.component.scss']
})
export class CollectionReportComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle: string;
form4:FormGroup;
dropdownSettings: IDropdownSettings = {};

  columnData = [];
  rowData = [];
  reportTypeData;
  locationData;
  constructor(private obj_DoctorService : DoctorService,private history: historyService) { 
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
    this.submitButtonTitle = 'Submit';
    this.bindSearchForm();
    this.userRightsData();
  }
  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let obj = {};
    obj['pageUrl'] = "collection-reports";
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
  bindSearchForm(){
   
    this.obj_DoctorService.getCollectionAdminReport().subscribe(response => {
      // this.forms.push(response['result']);
      this.reportTypeData=response['result'][0].options
      this.locationData=response['result'][1].options
    });

    // this.searchflds.push([
    //   {
    //     "type":"row",
    //     "label":"",
    //     "name":"",
    //     "className":"",
    //     "formControlName":"",
    //     "value":"",
    //     "align":"1h",
    //     "childControl":[
    //       {
    //         "type":"dropdown",
    //         "label":"Report Type*",
    //         "name":"report",
    //         "className":"col-sm-4",
    //         "formControlName":"report",
    //         "align":"1h",
    //         "options":[
    //           {label:'Collections Report', key : 1}
    //         ]
    //       },
    //       {
    //         "type":"datetime-local",
    //         "label":"From",
    //         "name":"from",
    //         "className":"col-sm-4",
    //         "formControlName":"from",
    //         "align":"2h",
    //       },
    //       {
    //         "type":"datetime-local",
    //         "label":"To",
    //         "name":"to",
    //         "className":"col-sm-4",
    //         "formControlName":"to",
    //         "align":"2h",
    //       }
    //     ]
    //   },
    //   // {
    //   //   "type":"row",
    //   //   "label":"",
    //   //   "name":"",
    //   //   "className":"",
    //   //   "formControlName":"",
    //   //   "value":"",
    //   //   "align":"2h",
    //   //   "childControl":[
    //   //     {
    //   //       "type":"datetime-local",
    //   //       "label":"From",
    //   //       "name":"from",
    //   //       "className":"col-sm-6",
    //   //       "formControlName":"from",
    //   //       "align":"2h",
    //   //     },
    //   //     {
    //   //       "type":"datetime-local",
    //   //       "label":"To",
    //   //       "name":"to",
    //   //       "className":"col-sm-6",
    //   //       "formControlName":"to",
    //   //       "align":"2h",
    //   //     }
    //   //   ]
    //   // }
    // ]);
  }
  showLabelData= false;
  showTableData = false;
 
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

 

  exportTable() {
    TableUtil.exportTableToExcel("downloadCollectionReport","Coollection Reports");
  }

}
