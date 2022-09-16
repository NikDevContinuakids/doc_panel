import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-product-about',
  templateUrl: './product-about.component.html',
  styleUrls: ['./product-about.component.scss']
})
export class ProductAboutComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  submitButtonTitle: string;
  formData: any;
  Id: string;
  title: string;

  myFiles: any[] = [];
  columnData :any[] = [];
  rowData :any[] = [];
  constructor( private histservice: historyService,
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router) { }

  ngOnInit(): void {

    ApiService.productAboutEdit.subscribe((data: string) => {
      this.Id = data;
      this.router.navigate(
        ['.'],
        {
          relativeTo: this.route,
          queryParams: { Id: data },
          queryParamsHandling: 'merge'
        });
    });

    if(!this.Id){
      this.getFormFields();
      this.title='Add Product';
      this.submitButtonTitle = 'Submit';
    } else {
     this.title = 'Edit Product';
     this.submitButtonTitle = 'Update';
     this.EditData(this.Id);
   }
    
  }

  EditData(Id){
    this.histservice.EditproductCatalogForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }
  
      // alert(JSON.stringify(data['result'])); 
    });
  }



  getFormFields() {
    debugger;
    this.histservice.AddproductCatalogForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {
  
      }
      // alert(JSON.stringify(data['result'])); 
    });
  }

  onFileChange(event: any) {

    if (event.target.files) {
      let fileFormate = '';
      let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif','png'];
      for (var i = 0; i < event.target.files.length; i++) {
        // fileFormate = event.target.files[i].name.split('.')[1];
        let lastIndex = event.target.files[i].name.lastIndexOf('.');
        fileFormate = event.target.files[i].name.substring((lastIndex + 1), event.target.files[i].name.length);
        if (fileformat.includes(fileFormate)) {
          this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
        }
      }
    }
  }

  SubmitData(data) {
    debugger;
    this.formData = new FormData();
    let obj = {
      'branch': data.branch,
      'ItemName': data.ItemName,
      'ItemType': data.ItemType,
      'LoyalityPoints':data.LoyalityPoints,
      'Description':data.Description,
      'Manufacturer':data.Manufacturer,
      'BestSuitedFor':data.BestSuitedFor,
      'Recommendation':data.Recommendation,
      'Ingredients':data.Ingredients,
      'Categories':data.Categories,
      'ID':''
    }
    if (this.Id)  
    obj["ID"] =this.Id;

    this.formData.append('data', JSON.stringify(obj));
    if(this.myFiles.length > 0){ 
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
    }
    } else {
    this.forms;
    this.formData.append("files[]", '','');
    }
    this.histservice.submitproductCatalogForm(this.formData).subscribe(response => {
      alert(response.msg);
      this.api.onFirstComponentButtonClickk();
    });
  }


}                                                                                                                                                                                                                                                                                                                                                                                    

// this.forms.push([
//   {
//     "type": "row", 
//     "name": "", 
//     "formControlName": "", 
//     "label": " ", 
//     "align": "1h", 
//     "value": "", 
//     "className": "", 
//     "childControl": [
//       {
//         "type": "file", 
//         "name": "fileCtrl", 
//         "formControlName": "fileCtrl", 
//         "label": " ", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-5"
//       },
//       {
//         "type": "textarea", 
//         "name": "itemName", 
//         "formControlName": "itemName", 
//         "label": "Item Name", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-7"
//       }
//     ]
//   },
//   {
//     "type": "row", 
//     "name": "", 
//     "formControlName": "", 
//     "label": " ", 
//     "align": "2h", 
//     "value": "", 
//     "className": "", 
//     "childControl": [
     
//       {
//         "type": "dropdown", 
//         "name": "itemType", 
//         "formControlName": "itemType", 
//         "label": "Item Type", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-2",
//         "options":[
//           {
//             "key":"199",
//             "label":"Item1"
//           },
//           {
//             "key":"200",
//             "label":"Item2"
//           },
//           {
//             "key":"201",
//             "label":"Item3"
//           }
//         ]
//       },
//       {
//         "type": "textarea", 
//         "name": "bonus", 
//         "formControlName": "bonus", 
//         "label": "Loyality Bonus", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-3"
//       },
//       {
//         "type": "textarea", 
//         "name": "description", 
//         "formControlName": "description", 
//         "label": "Description", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-7"
//       }
//     ]
//   },  
//   {
//     "type": "row", 
//     "name": "", 
//     "formControlName": "", 
//     "label": "", 
//     "align": "1h", 
//     "value": "", 
//     "className": "", 
//     "childControl": [
//       {
//         "type": "textarea", 
//         "name": "manufacturer", 
//         "formControlName": "manufacturer", 
//         "label": "Manufacturer", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-3"
//       },
//       {
//         "type": "textarea", 
//         "name": "suitedFor", 
//         "formControlName": "suitedFor", 
//         "label": "Best Suited For", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-3"
//       },
//       {
//         "type": "textarea", 
//         "name": "recommendation", 
//         "formControlName": "recommendation", 
//         "label": "Recommendation", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-3"
//       },
//       {
//         "type": "textarea", 
//         "name": "ingredients", 
//         "formControlName": "ingredients", 
//         "label": "Ingredients", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-3"
//       }
//     ]
//   },
//   {
//     "type": "row", 
//     "name": "", 
//     "formControlName": "", 
//     "label": "", 
//     "align": "2h", 
//     "value": "", 
//     "className": "", 
//     "childControl": [
//       {
//         "type": "textarea", 
//         "name": "categories", 
//         "formControlName": "categories", 
//         "label": "Categories", 
//         "align": null, 
//         "value": "", 
//         "className": "col-sm-12"
//       }
//     ]
//   }
// ])
