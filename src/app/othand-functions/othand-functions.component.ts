
import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';


@Component({
  selector: 'app-othand-functions',
  templateUrl: './othand-functions.component.html',
  styleUrls: ['./othand-functions.component.scss']
})
export class OTHandFunctionsComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast:NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];

      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit OT Hand Functions';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add OT Hand Functions';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
    //   this.forms.push(response['result']);
    // });
  }

  getFormFields() {
    this.histservice.getOTHandFunctionsForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] = this.ID;
      this.histservice.submitOTHandFunctionsForm(data).subscribe(response => {
        // alert(response.err);
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:10000});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:10000});
        }



        // if(response.err){
        //   document.getElementById("popup").innerHTML = `
        // <div class="alert alert-danger alert-dismissible fade show" role="alert">
        //  <strong>Error</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
        // }else
        // document.getElementById("popup").innerHTML = `
        // <div class="alert alert-success alert-dismissible fade show" role="alert">
        //  <strong>Success</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
      });
    }else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitOTHandFunctionsForm(data).subscribe(response => {
        // alert(response.err);

        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }


        // if(response.err){
        //   document.getElementById("popup").innerHTML = `
        // <div class="alert alert-danger alert-dismissible fade show" role="alert">
        //  <strong>Error</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
        // }else
        // document.getElementById("popup").innerHTML = `
        // <div class="alert alert-success alert-dismissible fade show" role="alert">
        //  <strong>Success</strong>
        //  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        // </div>
        // `;
      });

    }
  }
}

