import {
  Component,
  DebugElement,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { BehaviorSubject } from 'rxjs';
import { CommonFuntion } from '../common/commonFunction';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-dynamic-categoryform-builder',
  template: `
  <style>
  .table-dark {
    --bs-table-bg: #f08e04;
    --bs-table-striped-bg: #f08e04;
    --bs-table-striped-color: #fff;
    --bs-table-active-bg: #f08e04;
    --bs-table-active-color: #fff;
    --bs-table-hover-bg: #f08e04;
    --bs-table-hover-color: #fff;
    color: #fff;
    border-color: black;
  }

  table.show-my-request-table {
    border: 1px solid black;
    margin-left: auto;
    margin-right: auto;
    border-collapse: collapse;
  }
  tr.show-my-request-table-header {
    border: 1px solid black;
  }
  tr.show-my-request-table {
    border: 1px solid black;
  }
  tr.show-my-request-table:hover {
    background-color: #d3d3d3;
  }

  table.show-my-request-table tr td:first-child {
    background-color: #f08e04;
  }

  .appointmentBadgeClass {
    width: auto;
    height: auto;
    background: #e8ebee;
    border-radius: 20px;
    column-fill: auto;
  }

  .badgeText{
    margin: 15px;
  }
</style>

<form
  (ngSubmit)="submitData($event)"
  [formGroup]="form"
  class="form-horizontal"
>
  <!-- <div class="mb-3 row">
					<label for="inputPassword" class="col-sm-3 col-form-label">Password</label>
					<div class="col-sm-9">
					  <input type="password" class="form-control" id="inputPassword">
					</div>
					</div> -->

   <!-- <span class="p-0 m-0">(Note*)
  </span>
  <br>
  <span>1.File size less than 1 MB
    </span>
    <br>
    <span>2. Aspect Ratio 1:1 (h:w)</span> -->


  <div *ngFor="let field of fields" class="mb-3 row">
    <label class="form-label" [attr.for]="field.label" *ngIf="!field.align">
      <!-- <label class="col-sm-3 col-form-label" [attr.for]="field.label" *ngIf="!field.align"> -->

      <b> {{ field.label }} </b>
    </label>
    <div [ngSwitch]="field.type" *ngIf="!field.align">
      <!-- Input -->
      <input
        [attr.type]="field.type"
        class="form-control"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.formControlName"
        autocomplete="off"
        *ngSwitchCase="'text'"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
      />

      <!-- <input type="text" id="datepicker" class="datepicker"> -->
      <!-- datetime-local -->
      <input
        type="date"
        class="form-control"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.name"
        autocomplete="off"
        *ngSwitchCase="'datetime-local'"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
      />

      <!-- <input type="checkbox"  [id]="field.name" [name]="field.name"
    [formControlName]="field.name" *ngSwitchCase="'chkbox'"> -->

      <input
        type="checkbox"
        [id]="field.name"
        [name]="field.name"
        checked
        [formControlName]="field.name"
        *ngSwitchCase="'chkboxtick'"
      />

      <!-- <input [attr.type]="field.type" class="form-control" [id]="field.name" [name]="field.name"
        [formControlName]="field.name" autocomplete="off" *ngSwitchCase="'datetime-local'" [ngClass]="{
        'is-invalid': submitted && formControls[field.name].errors,
        'is-Dirty': form.get(field.name).dirty
      }" /> -->

      <input
        [formControlName]="field.name"
        [id]="field.name"
        type="file"
        *ngSwitchCase="'file'"
        multiple
        class="form-control"
      />

      <input
        type="time"
        class="form-control"
        *ngSwitchCase="'time'"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.formControlName"
        autocomplete="off"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
      />

      <!-- textbox -->
      <textarea
        class="form-control"
        [attr.rows]="field.rows"
        [id]="field.name"
        [name]="field.name"
        [formControlName]="field.formControlName"
        autocomplete="off"
        *ngSwitchCase="'textarea'"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
        [minlength]="field.minLength"
        [maxlength]="field.maxLength"
      ></textarea>

      <!-- datalist -->
      <input
        class="form-control"
        [attr.list]="field.name + 'options'"
        [id]="field.name"
        [name]="field.name"
        placeholder="Type to search..."
        [formControlName]="field.formControlName"
        *ngSwitchCase="'datalist'"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
      />
      <datalist [id]="field.name + 'options'" *ngSwitchCase="'datalist'">
        <option *ngFor="let item of field.options" [value]="item.Name">
          {{ item.Name }}
        </option>
      </datalist>

      <!-- checkbox -->
      <div *ngSwitchCase="'checkbox'">
        <div
          [formArrayName]="field.name"
          *ngFor="let opt of form.get(field.name).controls; let i = index"
          class="form-check form-check-inline"
        >
          <label class="form-check-label">
            <input
              [formControlName]="i"
              class="form-check-input"
              type="checkbox"
              [attr.id]="field['options'][i]['key']"
              [attr.value]="opt.value"
            />
            {{ field["options"][i]["label"] }}
          </label>
        </div>
      </div>

      <!-- Multiple CheckBox -->
      <!-- <select class="form-control" [id]="field.name" [formControlName]="field.formControlName"
      *ngSwitchCase="'dropdown'" [ngClass]="{
        'is-invalid': submitted && formControls[field.name].errors,
        'is-Dirty': form.get(field.name).dirty
      }">
      <option *ngFor="let opt of field.options" [value]="opt.key">
        {{ opt.label }}
      </option>
    </select> -->

      <!-- radiobutton -->
      <div *ngSwitchCase="'radiobutton'">
        <div
          class="form-check form-check-inline"
          *ngFor="let opt of field.options"
        >
          <input
            class="form-check-input"
            type="radio"
            [formControlName]="field.name"
            [id]="field.name"
            [value]="opt.key"
          />
          <label class="form-check-label" [attr.for]="field.name">
            {{ opt.label }}
          </label>
        </div>
      </div>

      <!-- dropdown -->
      <select
        class="form-select"
        [id]="field.name"
        [formControlName]="field.formControlName"
        *ngSwitchCase="'dropdown'"
        [ngClass]="{
          'is-invalid': submitted && formControls[field.name].errors,
          'is-Dirty': form.get(field.name).dirty
        }"
      >
        <option *ngFor="let opt of field.options" [value]="opt.key">
          {{ opt.label }}
        </option>
      </select>

      <!-- <textbox *ngSwitchCase="'text'" [field]="field" [form]="form"></textbox>
          <textareaCon *ngSwitchCase="'textarea'" [field]="field" [form]="form"></textareaCon>
          <datalistCon *ngSwitchCase="'datalist'" [field]="field" [form]="form"></datalistCon>
          <checkboxCon *ngSwitchCase="'checkbox'" [field]="field" [form]="form"></checkboxCon>
          <radiobuttonCon *ngSwitchCase="'radiobutton'" [field]="field" [form]="form"></radiobuttonCon>
          <dropdown *ngSwitchCase="'dropdown'" [field]="field" [form]="form"></dropdown> -->
    </div>

<!-- <span>hello</span> -->
    <div class="row" *ngIf="field.align && field.type == 'row'">
      <div [ngClass]="child.className" *ngFor="let child of field.childControl">
        <label class="form-label" [attr.for]="child.label" *ngIf="!child.style">
          <b>  {{ child.label }} </b>
        </label>
        <label
          class="form-label"
          style="
            display: block;
            text-align: center;
            line-height: 150%;
            padding-top: 30px;
          "
          *ngIf="child.style"
        >
        <b>  {{ child.label }}</b>
        </label>
        <!-- toggle button  -->
        <div class="form-check form-switch float-end" *ngIf="child.showToggle">
          <div class="row g-2">
            <div class="col">
              <input
                class="form-check-input ms-0"
                type="checkbox"
                role="switch"
                [id]="child.showToggle.name"
                [name]="child.showToggle.name"
                [formControlName]="child.showToggle.formControlName"
                autocomplete="off"
                [checked]="child.showToggle.value"
              />
              &nbsp;
              <label class="form-check-label" [for]="child.showToggle.name"
                ><small> {{ child.showToggle.label }} </small></label
              >
            </div>
          </div>
        </div>
        <div [ngSwitch]="child.type">
          <!-- Time -->
          <input
            type="time"
            class="form-control"
            *ngSwitchCase="'time'"
            [id]="child.name"
            [name]="child.name"
            [formControlName]="child.formControlName"
            autocomplete="off"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          />
          <!-- min="09:00" max="18:00" value="13:30"-->

          <!-- Input -->
          <input
            [attr.type]="field.type"
            class="form-control"
            [id]="child.name"
            [name]="child.name"
            [formControlName]="child.formControlName"
            autocomplete="off"
            *ngSwitchCase="'text'"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          />

          <!-- File -->
          <!-- <label [for]="file">Choose a profile picture:</label> -->
          <input
 type="file" class="form-control" [id]="child.name" [name]="child.name"
            [formControlName]="child.formControlName" autocomplete="off" *ngSwitchCase="'file'" [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }" />

          <!-- datetime-local -->
          <input
            type="date"
            class="form-control"
            [id]="child.name"
            [name]="child.name"
            [formControlName]="child.formControlName"
            autocomplete="off"
            *ngSwitchCase="'datetime-local'"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          />

          <!-- <input [attr.type]="field.type" class="form-control" [id]="field.name" [name]="field.name"
            [formControlName]="field.name" autocomplete="off" *ngSwitchCase="'datetime-local'" [ngClass]="{
            'is-invalid': submitted && formControls[field.name].errors,
            'is-Dirty': form.get(field.name).dirty
          }" /> -->

          <!-- TextBox -->
          <textarea
            class="form-control"
            [attr.rows]="child.rows"
            [id]="child.name"
            [name]="child.name"
            [formControlName]="child.formControlName"
            autocomplete="off"
            *ngSwitchCase="'textarea'"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          ></textarea>

          <!-- DataList -->
          <input
            class="form-control"
            [attr.list]="child.name + 'options'"
            [id]="child.name"
            [name]="child.name"
            placeholder="Type to search..."
            [formControlName]="child.formControlName"
            *ngSwitchCase="'datalist'"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          />
          <datalist [id]="child.name + 'options'" *ngSwitchCase="'datalist'">
            <option *ngFor="let item of child.options" [value]="item.Name">
              {{ item.Name }}
            </option>
          </datalist>

          <!-- CheckBox -->
          <div *ngSwitchCase="'checkbox'">
            <div
              *ngFor="let opt of child.options"
              class="form-check form-check-inline"
            >
              <label class="form-check-label">
                <input
                  [formControlName]="opt.key"
                  class="form-check-input"
                  type="checkbox"
                  [attr.id]="opt.name"
                  [attr.value]="opt.value"
                  [ngClass]="{
                    'is-invalid': submitted && formControls[child.name].errors,
                    'is-Dirty': form.get(child.name).dirty
                  }"
                />
                {{ opt.label }}
              </label>
            </div>
          </div>

          <!-- RadioButton -->
          <div *ngSwitchCase="'radiobutton'">
            <div
              *ngFor="let opt of child.options"
              class="form-check form-check-inline"
            >
              <label class="form-check-label">
                <input
                  [formControlName]="child.key"
                  class="form-check-input"
                  type="radio"
                  [attr.id]="child.name"
                  [value]="opt.key"
                  [attr.for]="child.value"
                  [ngClass]="{
                    'is-invalid': submitted && formControls[child.name].errors,
                    'is-Dirty': form.get(child.name).dirty
                  }"
                />
                {{ opt.label }}
              </label>
            </div>
          </div>

          <!-- Dropdown -->
          <select
            class="form-select"
            [id]="child.name"
            [formControlName]="child.formControlName"
            *ngSwitchCase="'dropdown'"
            [ngClass]="{
              'is-invalid': submitted && formControls[child.name].errors,
              'is-Dirty': form.get(child.name).dirty
            }"
          >
            <option *ngFor="let opt of child.options" [value]="opt.key">
              {{ opt.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <div class="row" *ngIf="!field.align && field.type == 'table'">
      <table class="table table-bordered textwrap mb-0" #Slottable>
        <thead>
          <tr class="table-dark">
            <th scope="col">S. No.</th>
            <th scope="col" *ngFor="let columnName of field.columnData">
              {{ columnName }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            *ngFor="let data of field.rowData; let i = index"
            [id]="'table' + field.name"
          >
            <td>{{ i + 1 }}</td>
            <td>{{ data["Day"] }}</td>
            <td *ngIf="data.type == 'multiSlot'">
              <div formArrayName="{{ 'slots_' + data['Day'] }}">
                <div
                  class="row"
                  *ngFor="
                    let slot of form.get('slots_' + data['Day'])['controls'];
                    let i = index
                  "
                  [formGroupName]="i"
                >
                  <div class="row">
                    <div class="col-sm-5">
                      <label class="form-label"> From </label>
                      <div>
                        <input
                          type="time"
                          class="form-control"
                          [id]="data['Day'] + '_From_' + i"
                          [name]="data['Day'] + '_From_' + i"
                          formControlName="FromSlot"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('FromSlot').errors,
                            'is-Dirty': slot.get('FromSlot').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-5">
                      <label class="form-label"> To </label>
                      <div>
                        <input
                          type="time"
                          class="form-control"
                          [id]="data['Day'] + '_To_' + i"
                          [name]="data['Day'] + '_To_' + i"
                          formControlName="ToSlot"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('ToSlot').errors,
                            'is-Dirty': slot.get('ToSlot').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-2">
                      <a
                        class="btn btn-primary float-right btn-xs mr-2"
                        *ngIf="
                          i ==
                          form.get('slots_' + data['Day'])['controls'].length -
                            1
                        "
                        (click)="
                          addSlotFormGroup(
                            'slots_' + data['Day'],
                            data['Day'],
                            i
                          )
                        "
                      >
                        <i class="bi bi-plus"></i>
                      </a>
                      <a
                        class="btn btn-danger float-right btn-xs mr-2"
                        *ngIf="
                          form.get('slots_' + data['Day'])['controls'].length >
                          1
                        "
                        (click)="removeOrClearSlot('slots_' + data['Day'], i)"
                      >
                        <i class="bi bi-dash"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="row" *ngIf="!field.align && field.type == 'DataTable'">
      <table class="table table-bordered textwrap mb-0 show-my-request-table">
        <thead>
          <tr class="table-dark">
            <th scope="col" *ngFor="let columnName of field.columnData">
              {{ columnName }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            *ngFor="let data of field.rowData; let i = index"
            [id]="field.name"
          >
            <td
              *ngFor="let columnName of field.columnData; let ind = index"
              [ngClass]="field.columnClass ? field.columnClass : ''"
            >
              <!-- <button *ngIf="data[columnName] && ind > 0" type="button" [ngClass]="ind > 0 ? 'btn btn-primary' : ''"
                data-toggle="modal" data-target="#exampleModal">
                {{ data[columnName] }}
              </button> -->
              <span
                *ngIf="ind == 0"
                [ngClass]="ind > 0 ? 'badge bg-info text-dark' : ''"
                >{{ data[columnName] }}
              </span>

              <span
                style="cursor: pointer; font-size: smaller;"
                *ngIf="ind > 0 && getData(data[columnName], 'Appoint')"
                [ngClass]="ind > 0 ? 'badge bg-info text-dark' : ''"
                (click)="getAppointmentDetails(data[columnName], 'Appoint_ID')"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                >{{ getData(data[columnName], 'Appoint') }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Package Services -->
    <div class="row" *ngIf="!field.align && field.type == 'table1'">
      <table>
        <tbody>
          <tr
            *ngFor="let data of field.rowData; let i = index"
            [id]="'table1' + field.name"
          >
            <td *ngIf="data.type == 'multiSlot1'">
              <div formArrayName="{{ 'slots_' + data['Day'] }}">
                <div
                  class="row"
                  *ngFor="
                    let slot of form.get('slots_' + data['Day'])['controls'];
                    let i = index
                  "
                  [formGroupName]="i"
                >
                  <div class="row">
                    <div class="col-sm-3">
                      <div>
                        <label>Service Name</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="servicename"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('servicename').errors,
                            'is-Dirty': slot.get('servicename').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-2">
                      <div>
                        <label>Price</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="price"
                          [ngClass]="{
                            'is-invalid': submitted && slot.get('price').errors,
                            'is-Dirty': slot.get('price').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-2">
                      <div>
                        <label>Session</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="session"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('session').errors,
                            'is-Dirty': slot.get('session').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-2">
                      <div>
                        <label>Total Cost</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="totalcost"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('totalcost').errors,
                            'is-Dirty': slot.get('totalcost').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-2">
                      <div>
                        <label>Valid [month]</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="validmonth"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('validmonth').errors,
                            'is-Dirty': slot.get('validmonth').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-1">
                      <a
                        class="btn btn-primary float-right btn-xs mr-2"
                        *ngIf="
                          i ==
                          form.get('slots_' + data['Day'])['controls'].length -
                            1
                        "
                        (click)="
                          addSlotFormGroup1(
                            'slots_' + data['Day'],
                            data['Day'],
                            i
                          )
                        "
                      >
                        <i class="bi bi-plus"></i>
                      </a>
                      <a
                        class="btn btn-danger float-right btn-xs mr-2"
                        *ngIf="
                          form.get('slots_' + data['Day'])['controls'].length >
                          1
                        "
                        (click)="removeOrClearSlot1('slots_' + data['Day'], i)"
                      >
                        <i class="bi bi-dash"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Package Payment -->
    <div class="row" *ngIf="!field.align && field.type == 'table2'">
      <table>
        <thead>
          <tr class="text-dark;">
            <th class="col-sm-3">Payment Methods</th>
          </tr>
        </thead>
        <tbody>
          <tr
            *ngFor="let data of field.rowData; let i = index"
            [id]="'table2' + field.name"
          >
            <td *ngIf="data.type == 'multiSlot2'">
              <div formArrayName="{{ 'slots_' + data['Day'] }}">
                <div
                  class="row"
                  *ngFor="
                    let slot of form.get('slots_' + data['Day'])['controls'];
                    let i = index
                  "
                  [formGroupName]="i"
                >
                  <div class="row">
                    <div class="col-sm-3">
                      <div>
                        <label>Payment Mode</label>
                        <select
                          type="dropdown"
                          class="form-select"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="paymentmode"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('paymentmode').errors,
                            'is-Dirty': slot.get('paymentmode').dirty
                          }"
                        >
                          <option value="Cash">Cash</option>
                          <option value="Upi">Upi</option>
                          <option value="Cheque">Cheque</option>
                          <option value="Card">Card</option>
                          <option value="Online">Online</option>
                          <option value="Prepaid">Prepaid</option>
                        </select>
                      </div>
                    </div>
                    <div class="col-sm-4">
                      <div>
                        <label>Amount</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="amount"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('amount').errors,
                            'is-Dirty': slot.get('amount').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-4">
                      <div>
                        <label>Transaction ID</label>
                        <input
                          type="input"
                          class="form-control"
                          [id]="data['Day'] + i"
                          [name]="data['Day'] + i"
                          formControlName="transactionid"
                          [ngClass]="{
                            'is-invalid':
                              submitted && slot.get('transactionid').errors,
                            'is-Dirty': slot.get('transactionid').dirty
                          }"
                        />
                      </div>
                    </div>
                    <div class="col-sm-1">
                      <a
                        class="btn btn-primary float-right btn-xs mr-2"
                        *ngIf="
                          i ==
                          form.get('slots_' + data['Day'])['controls'].length -
                            1
                        "
                        (click)="
                          addSlotFormGroup2(
                            'slots_' + data['Day'],
                            data['Day'],
                            i
                          )
                        "
                      >
                        <i class="bi bi-plus"></i>
                      </a>
                      <a
                        class="btn btn-danger float-right btn-xs mr-2"
                        *ngIf="
                          form.get('slots_' + data['Day'])['controls'].length >
                          1
                        "
                        (click)="removeOrClearSlot2('slots_' + data['Day'], i)"
                      >
                        <i class="bi bi-dash"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- added by: Manish, Date: 26-7-2022, Purpose: to create multiple row with different controls on button click-->
    <div
      class="row"
      *ngIf="!field.align && field.type == 'difCtrlsWithAddFunc'"
    >
      <div formArrayName="field.name">
        <div class="row"
          *ngFor="let ctrls of form.get(field.name)['controls']; let i = index"
          [formGroupName]="i"
        >
          <div class="row">
            <div class="col-md-3" *ngFor="let ctrl of field.childControls; let ind = index">
              <div class="col-md-3" *ngFor="let ctr of form.get(field.name)['controls'][i].get(ctrl.type)['controls']; let ind = index">
                hiiiiiiiiiii
              </div>
              <div [ngSwitch]="field.childControls[ind].type" class="row">
                <label class="form-label" [attr.for]="ctrl.label">
                  {{ ctrl.label }}
                </label>
                <!-- dropdown -->
                <select
                  class="form-select"
                  [id]="ctrl.name"
                  [formControlName]="ctrl.type + '_' + ind"
                  *ngSwitchCase="'dropdown'"
                >
                <!-- [ngClass]="{
                  'is-invalid': submitted && ctrls.get(ctrl.type + '_' + ind).errors,
                  'is-Dirty': ctrls.get(ctrl.type + '_' + ind).dirty
                }" -->
                  <option *ngFor="let opt of ctrl.options" [value]="opt.key">
                    {{ opt.label }}
                  </option>
                </select>

                <!-- Input -->
                <input
                  [attr.type]="ctrl.type"
                  class="form-control"
                  [id]="ctrl.name"
                  [name]="ctrl.name"
                  [formControlName]="ctrl.type + '_' + ind"
                  autocomplete="off"
                  *ngSwitchCase="'text'"
                />
                <!-- [ngClass]="{
                  'is-invalid': submitted && ctrls.get(ctrl.type + '_' + ind).errors,
                  'is-Dirty': ctrls.get(ctrl.type + '_' + ind).dirty
                }"-->
              </div>
            </div>
            <div class="col-sm-1">
              <a class="btn btn-primary float-right btn-xs mr-2"
                (click)="addFormGroup(field.name)">
                <i class="bi bi-plus"></i>
              </a>
              <!-- <a class="btn btn-danger float-right btn-xs mr-2"
                *ngIf="i == (form.get('slots_' + data['Day'])['controls'].length - 1)"
                *ngIf="(form.get('slots_' + data['Day'])['controls'].length) > 1"
                (click)="removeOrClearSlot4(('slots_' + data['Day']), i)">
                <i class="bi bi-dash"></i>
              </a> -->
            </div>

            <!-- <div class="col-sm-5">
              <label class="form-label">
                From
              </label>
              <div>
                <input type="time" class="form-control" [id]="data['Day'] + '_From_' + i"
                  [name]="data['Day'] + '_From_' + i" formControlName="FromSlot" [ngClass]="{
                  'is-invalid': submitted && slot.get('FromSlot').errors,
                  'is-Dirty': slot.get('FromSlot').dirty
                }">
              </div>
            </div>
            <div class="col-sm-5">
              <label class="form-label">
                To
              </label>
              <div>
                <input type="time" class="form-control" [id]="data['Day'] + '_To_' + i"
                  [name]="data['Day'] + '_To_' + i" formControlName="ToSlot" [ngClass]="{
                  'is-invalid': submitted && slot.get('ToSlot').errors,
                  'is-Dirty': slot.get('ToSlot').dirty
                }">
              </div>
            </div>
            <div class="col-sm-2">
              <a class="btn btn-primary float-right btn-xs mr-2"
                *ngIf="i == (form.get('slots_' + data['Day'])['controls'].length - 1)"
                (click)="addSlotFormGroup(('slots_' + data['Day']), data['Day'] , i)">
                <i class="bi bi-plus"></i>
              </a>
              <a class="btn btn-danger float-right btn-xs mr-2"
                *ngIf="(form.get('slots_' + data['Day'])['controls'].length) > 1"
                (click)="removeOrClearSlot(('slots_' + data['Day']), i)">
                <i class="bi bi-dash"></i>
              </a>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="col-auto" *ngIf="submitButtonTitle">
    <button type="submit" class="btn btn-primary">
      {{ submitButtonTitle }}
    </button>
    &nbsp;
    <button type="reset" class="btn btn-danger">Reset</button>
  </div>
</form>

<!-- Modal -->
<div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Appointment Details</h5>
        <button type="button" #closebutton class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <div *ngIf="AppointmentDetails">
          <dl class="row">
            <dt class="col-sm-3 text-truncate text-end">Consult Id :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['ID']}}</dd>
            <dt class="col-sm-3 text-truncate text-end">Appointment Status :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Status']}}</dd>

            <dt class="col-sm-3 text-truncate text-end">Patient Name :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Patient']}}</dd>
            <dt class="col-sm-3 text-truncate text-end">Mobile No. :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Mobile']}}</dd>

            <dt class="col-sm-3 text-truncate text-end">Procedure :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Procedure']}}</dd>
            <dt class="col-sm-3 text-truncate text-end">Room No. :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Room']}}</dd>

            <dt class="col-sm-3 text-truncate text-end">Date :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Date']}}</dd>
            <dt class="col-sm-3 text-truncate text-end">Time :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Time']}}</dd>

            <dt class="col-sm-3 text-truncate text-end">Duration :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Duration']}}</dd>
            <dt class="col-sm-3 text-truncate text-end">Age :</dt>
            <dd class="col-sm-3">{{AppointmentDetails['Age']}}</dd>
          </dl>

          <!-- <div class="row">
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Consult Id : {{AppointmentDetails['ID']}}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Appointment Status : {{AppointmentDetails['Status']}}</span>
              </div>
            </div>
          </div> -->
          <!-- <div class="row p-2">
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Patient Name : {{AppointmentDetails['Patient']}}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Mobile No. : {{AppointmentDetails['Mobile']}}</span>
              </div>
            </div>
          </div> -->
          <!-- <div class="row p-2">
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Procedure : {{AppointmentDetails['Procedure']}}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Room No. : {{AppointmentDetails['Room']}}</span>
              </div>
            </div>
          </div> -->
          <!-- <div class="row p-2">
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Date : {{AppointmentDetails['Date']}}</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Time : {{AppointmentDetails['Time']}}</span>
              </div>
            </div>
          </div> -->
          <!-- <div class="row p-2">
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Duration : {{AppointmentDetails['Duration']}} Minutes</span>
              </div>
            </div>
            <div class="col-md-6">
              <div class="appointmentBadgeClass text-right">
                <span class="badgeText">Age : {{AppointmentDetails['Age']}}</span>
              </div>
            </div>
          </div> -->
        </div>
      </div>
      <div class="modal-footer" *ngIf="AppointmentDetails">
        <button class="btn btn-info btn-xs" (click)="checkInAppointment(AppointmentDetails['ID'])">CHECK-IN </button>
        <button class="btn btn-secondary btn-xs" (click)="closePoup()"
            [routerLink]="['/add-patient-appointments']"
            [queryParams]="{ID: AppointmentDetails['ID']}">EDIT </button>
        <button class="btn btn-warning btn-xs" (click)="copyAppointment(AppointmentDetails['ID'])">COPY </button>
        <button class="btn btn-danger btn-xs" (click)="cancelAppointment(AppointmentDetails['ID'])">CANCEL </button>
        <!-- <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button> -->
      </div>
    </div>
  </div>
</div>

`,
  //templateUrl: './dynamic-categoryform-builder.component.html',
  //styleUrls: ['./dynamic-categoryform-builder.component.scss']
})
export class DynamicCategoryformBuilderComponent implements OnInit {
  @Output() onSubmit = new EventEmitter(); // going
  @Input() fields: any[] = [];             // coming
  @Input() submitButtonTitle: string;
  form: FormGroup;
  submitted = false;
  @Input() events = new BehaviorSubject(0);
  meridian = true;
  time = { hour: 13, minute: 30 };

  constructor(private commonFuntion: CommonFuntion,
    private obj_doctorService: DoctorService,
    private toast: NgToastService,) { }

  fieldsCtrls = {};
  ngOnInit() {
    this.fieldsCtrls = {};
    for (const f of this.fields) {
      if (f.hasOwnProperty('childControl')) {
        for (const cf of f.childControl) {
          this.bindControl(cf);
        }
      }
      if (f.hasOwnProperty('childControls')) {
        this.bindControls(f.childControls, f.name);
      }
      else {
        this.bindControl(f);
      }
      // if (f.type !== "checkbox") {
      //     this.fieldsCtrls[f.name] = new FormControl(
      //       f.value || "",
      //       this.commonFuntion.bindValidations(f.validations || [])
      //     );
      // } else {
      //   const opts = {};
      //   for (const opt of f.options) {
      //     opts[opt.key] = new FormControl(opt.value);
      //   }
      //   this.fieldsCtrls[f.name] = new FormGroup(opts);
      // }
    }

    Object.keys(this.fieldsCtrls).map(x => { if(!x){ delete this.fieldsCtrls[x]; }});
    this.form = new FormGroup(this.fieldsCtrls);
  }

  private checkboxListCtrls(optionData, selectedData): FormArray {
    const arr = optionData.map(opt => {
      return new FormControl(false);
    });
    return new FormArray(arr);
  }

  bindControls(childControls: any, formControlName: string) {
    let obj = {};
    childControls.forEach((row, index) => {
      obj[row.type + '_' + index] = new FormControl('', Validators.required);
    });
    this.fieldsCtrls[formControlName] = new FormArray([new FormGroup(obj)])
  }

  public addFormGroup(arrayName) {
    const ctrls = this.form.get(arrayName) as FormArray;
    ctrls.push(this.createFormGroup(Object.keys(ctrls['controls'][0]['controls'])));
  }

  private createFormGroup(childControls): FormGroup {
    let obj = {};
    childControls.forEach((row, index) => {
      obj[row] = new FormControl('', Validators.required);
    });
    return new FormGroup(obj)
  }

  bindControl(f: any) {
    if (f.type == 'table') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup(row['Day'], 0)])
      });
    } else if (f.type == 'table1') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup1(row['Day'], 0)])
      });
    } else if (f.type == 'table2') {
      f.rowData.forEach((row, index) => {
        let GroupName = ('slots' + '_' + row['Day']);
        this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup2(row['Day'], 0)])
      });
    } else if (f.type !== 'checkbox') {
      this.fieldsCtrls[f.name] = new FormControl(
        f.value,
        this.commonFuntion.bindValidations(f.validations || [])
      );
    } else  {
      this.fieldsCtrls[f.name] = this.checkboxListCtrls(f.options, f.value);

      // const opts = {};
      // for (const opt of f.options) {
      //   opts[opt.key] = new FormControl(opt.value);
      // }
      // this.fieldsCtrls[f.name] = new FormGroup(opts);
    }

    if (f.hasOwnProperty('showToggle')) {
      this.bindControl(f.showToggle);
    }
  }

  // bindControl(f: any) {
  //   if (f.type == 'table') {
  //     // this.fieldsCtrls[f.name] = new FormArray([
  //     //   ...f.rowData.map(
  //     //     (r, index) => {
  //     //       new FormGroup(
  //     //         Object.entries(r).reduce((acc, [k, v]) => {
  //     //           acc[k] = new FormControl(v || "", []);
  //     //           return acc;
  //     //         }, {})
  //     //       )
  //     //     }
  //     //   )
  //     // ]);
  //   } else if (f.type !== 'checkbox') {
  //     this.fieldsCtrls[f.name] = new FormControl(
  //       f.value,
  //       this.commonFuntion.bindValidations(f.validations || [])
  //     );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }

  //   if (f.hasOwnProperty('showToggle')) {
  //     this.bindControl(f.showToggle);
  //   }
  // }

  // bindControl(f: any) {
  //   if (f.type == 'table') {
  //     f.rowData.forEach((row, index) => {
  //       let GroupName = ('slots' + '_' + row['Day']);
  //       this.fieldsCtrls[GroupName] = new FormArray([this.createSlotFormGroup(row['Day'], 0)])
  //     });
  //   } else if (f.type !== 'checkbox') {
  //     this.fieldsCtrls[f.name] = new FormControl(
  //       f.value,
  //       this.commonFuntion.bindValidations(f.validations || [])
  //     );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }

  //   if (f.hasOwnProperty('showToggle')) {
  //     this.bindControl(f.showToggle);
  //   }
  // }

  private createSlotFormGroup(row, index): FormGroup {
    let obj = {};
    obj['FromSlot'] = new FormControl('', Validators.required)
    obj['ToSlot'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup(row, slots.length));
  }

  public removeOrClearSlot(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
    }
  }

  private createSlotFormGroup1(row, index): FormGroup {
    let obj = {};
    obj['servicename'] = new FormControl('', Validators.required)
    obj['price'] = new FormControl('', Validators.required)
    obj['session'] = new FormControl('', Validators.required)
    obj['totalcost'] = new FormControl('', Validators.required)
    obj['validmonth'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup1(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup1(row, slots.length));
  }

  public removeOrClearSlot1(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
    }
  }

  private createSlotFormGroup2(row, index): FormGroup {
    let obj = {};
    obj['paymentmode'] = new FormControl('', Validators.required)
    obj['amount'] = new FormControl('', Validators.required)
    obj['transactionid'] = new FormControl('', Validators.required)
    return new FormGroup(obj)
  }

  public addSlotFormGroup2(arrayName, row, index) {
    const slots = this.form.get(arrayName) as FormArray;
    slots.push(this.createSlotFormGroup2(row, slots.length));
  }

  public removeOrClearSlot2(arrayName: any, i: number) {
    const slot = this.form.get(arrayName) as FormArray
    if (slot.length > 1) {
      slot.removeAt(i)
    } else {
      slot.reset()
    }
  }

  // bindControl(f: any) {
  //   if (f.type !== "checkbox") {
  //       this.fieldsCtrls[f.name] = new FormControl(
  //         f.value || "",
  //         this.commonFuntion.bindValidations(f.validations || [])
  //       );
  //   } else {
  //     const opts = {};
  //     for (const opt of f.options) {
  //       opts[opt.key] = new FormControl(opt.value);
  //     }
  //     this.fieldsCtrls[f.name] = new FormGroup(opts);
  //   }
  // }

  get formControls() {
    return this.form.controls;
  }

  toggleMeridian() {
    this.meridian = !this.meridian;
  }

  // bindValidations(validations: any) {
  //   if (validations.length > 0) {
  //     const validList = [];
  //     validations.forEach(valid => {
  //       // validList.push(valid.validator);
  //       validList.push(this.validationsType(valid.name));
  //     });
  //     return validList;
  //   }
  //   return null;
  // }

  // validationsType(validatorName) {
  //   switch(validatorName){
  //     case 'required':
  //       return Validators.required;
  //     case 'email':
  //       return Validators.email;
  //   }
  //   return null;
  // }

  submitData(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.submitted = true;
    if (this.form.valid) {
      this.fields.forEach(data => {
        if (data.type == "checkbox") {
          let checkBoxValues = this.form.value[data.formControlName];
          let obj = {};
          data.options.forEach((element, index) => {
            if (checkBoxValues[index])
              obj[element.key] = checkBoxValues[index];
          });
          this.form.value[data.formControlName] = obj;
        }
      });
      this.onSubmit.emit(this.form.value);
      this.submitted = false;
    }
    // else {
    //   this.validateAllFormFields(this.form);
    //   // this.submitted = false;
    // }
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

  AppointmentDetails: any;
  getAppointmentDetails(event, key) {
    if(event.hasOwnProperty(key)) {
      this.obj_doctorService.getAllAppointmentDetail({id: event[key]}).subscribe(response => {
        this.AppointmentDetails = response['result'][0];
      })
    }
  }

  getData(data, key) {
    if(data.hasOwnProperty(key))
      return data[key]
    else return ''
  }

  @ViewChild('closebutton') closebutton;
  closePoup(){
    this.closebutton.nativeElement.click();
  }

  cancelAppointment(Id: number){
    this.obj_doctorService.cancelAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  checkInAppointment(Id: number){
    this.obj_doctorService.checkInAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  checkOutAppointment(Id: number){
    this.obj_doctorService.checkOutAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  copyAppointment(Id: number){
    this.obj_doctorService.copyAppointment(Id).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

}
