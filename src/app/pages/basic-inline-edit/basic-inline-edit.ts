import {Component, inject, OnInit} from '@angular/core';
import {FlowbiteService} from '../../service/flowbite';
import {initFlowbite} from 'flowbite';
import {HttpClient} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-basic-inline-edit',
  imports: [
    FormsModule,
    JsonPipe
  ],
  templateUrl: './basic-inline-edit.html',
  styleUrl: './basic-inline-edit.scss'
})
export class BasicInlineEdit implements OnInit {

  private http = inject(HttpClient);
  userArray: any[] = [];
  oldUserOb: any;

  constructor(private flowbiteService: FlowbiteService) {
  }

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.loadAllUser();
  }

  loadAllUser() {
    this.http.get('https://jsonplaceholder.typicode.com/users').subscribe((res: any) => {
      this.userArray = res;
    });
  }

  onEdit(userObj: any) {
    this.oldUserOb = JSON.stringify(userObj);
    this.userArray.forEach(element => {
      element.isEdit = false;
    });
    userObj.isEdit = true;
  }

  onAdd() {
    const obj =
      {
        "id": 1,
        "name": "",
        "username": "",
        "email": "",
        "phone": "",
        "website": "",
        "isEdit": true,
      };
    this.userArray.unshift(obj);
  }

  onUpdate(userObj: any) {
    return;
  }

  onCancel(obj: any) {
    const oldObj = JSON.parse(this.oldUserOb);
    obj.name = oldObj.name;
    obj.isEdit = false;
  }
}
