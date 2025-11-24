// employee-form.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EmployeeService, Employee } from '../employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent {
  @Input() model: Employee | null = null; // null => create
  @Output() saved = new EventEmitter<void>();

  name = '';
  role = '';
  email = '';
  salary='';
  ImageUrl='';
  constructor(private svc: EmployeeService) {}

  ngOnChanges() {
    if (this.model) {
      this.name = this.model.name;
      this.role = this.model.role;
      this.email = this.model.email || '';
      //this.salary=this.model.salary;
    } else {
      this.name = this.role = this.email = '';
    }
  }

  save() {
    if (this.model) {
      this.svc.update(this.model.id, { name: this.name, role: this.role, email: this.email,salary: this.salary,imageUrl: this.ImageUrl});
    } else {
      this.svc.create({ name: this.name, role: this.role, email: this.email ,salary:this.salary,imageUrl: this.ImageUrl});
    }
    this.saved.emit();
  }
}
