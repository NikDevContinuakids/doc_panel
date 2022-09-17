import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
@Component({
  selector: 'app-deduct-inventory-quantity',
  templateUrl: './deduct-inventory-quantity.component.html',
  styleUrls: ['./deduct-inventory-quantity.component.scss']
})
export class DeductInventoryQuantityComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  Id: string; 
  PID: any;
  title: string;
  constructor(private histservice: historyService, 
    private router: Router,
    private route: ActivatedRoute
    ) { }
  ngOnInit(): void {
    ApiService.deductQuantity.subscribe((data: string) => {
      debugger;
      this.Id = data;
      this.router.navigate(
        ['.'],
        {
          relativeTo: this.route,
          queryParams: { Id: data },
          queryParamsHandling: 'merge'
        });
    });

    if (this.Id) {
      this.getFormFields(this.Id);
      this.title = 'Deduct Quantity';
      this.submitButtonTitle = 'Update';
    } 

  }
  getFormFields(Id){
    debugger;
    this.histservice.DeductQTYInventoryForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result'])); 
    });
  }

  SubmitData(data) {
    if (this.Id != null && this.Id != undefined && this.Id != "") {
      data["ID"] = this.Id;
      this.histservice.submitDeductQTYInventory(data).subscribe(response => {
        alert(response.msg);
        ApiService.closeModal7.next('1');
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitDeductQTYInventory(data).subscribe(response => {
        alert(response.msg);
        ApiService.closeModal7.next('1');
      });
    }
  }


  // SubmitData(data) {   
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {  
  //     data["ID"] =this.ID;
  //     this.histservice.submitDeductQTYInventory(data).subscribe(response => {  
  //       alert(response.msg);       
  //     });     
  //   }  
  //   else{  
  //     data["ID"] =this.ID;
  //     this.histservice.submitDeductQTYInventory(data).subscribe(response => {  
  //       alert(response.msg);       
  //     });  
  //   }      
  // } 

  // SubmitData(data) {
  //   debugger;
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["PID"] = this.ID;
  //     this.histservice.submitDeductQTYInventory(data).subscribe(response => {
  //       alert(response.msg);
  //     });
  //   }
  //   else {
  //     if (this.PID != null && this.PID != undefined && this.PID != "") {
  //       data["PID"] = this.PID;
  //     }
  //     else {
  //       data["PID"] = "1";
  //     }
  //     this.histservice.submitDeductQTYInventory(data).subscribe(response => {
  //       alert(response.msg);
  //     });

  //   }
  // }

}
