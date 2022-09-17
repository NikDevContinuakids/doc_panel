import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-inventory-quantity',
  templateUrl: './add-inventory-quantity.component.html',
  styleUrls: ['./add-inventory-quantity.component.scss']
})
export class AddInventoryQuantityComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  Id: string; 
  title: string;
  PID: any;
  @Output() closemodal = new EventEmitter<any>();
  constructor( private histservice: historyService,
    private router: Router,
    private route: ActivatedRoute

    ) { }

  ngOnInit(): void {
    ApiService.addQuantity.subscribe((data: string) => {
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
      this.title = 'Add Quantity';
      this.submitButtonTitle = 'Update';
    } 
    // this.onCloseModal(true);
  }

  onCloseModal(event:any) {
    this.closemodal.emit(true);
  }

  getFormFields(Id){
    debugger;
    this.histservice.AddQTYInventoryForm(Id).subscribe(data => {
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
      this.histservice.submitAddQTYInventory(data).subscribe(response => {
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
      this.histservice.submitAddQTYInventory(data).subscribe(response => {
        alert(response.msg);
        // this.api.onFirstComponentButtonClick();
        ApiService.closeModal7.next('1');

        // close method
      });
    }
  }


}
