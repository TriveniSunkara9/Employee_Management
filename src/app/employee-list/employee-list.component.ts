// employee-list.component.ts (add or merge these parts)
import { Component } from '@angular/core';
import { EmployeeService, Employee } from '../employee.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent {
  employees$: Observable<Employee[]>;
  search = '';

  // fallback image (you can change to any valid URL)
  defaultImage = 'https://images.unsplash.com/photo-1545996124-6c5c8a6bdb9b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder';

  constructor(private svc: EmployeeService) {
    this.employees$ = this.svc.getAll();
  }

  edit(emp: Employee) {
    console.log('Edit', emp);
    // implement edit logic (open form/modal, set selected model)
  }

  delete(id: number) {
    this.svc.delete(id);
  }

  formatSalary(s: any) {
    if (!s && s !== 0) return '—';
    // if salary stored as number: show with currency
    if (typeof s === 'number') {
      return '$' + s.toLocaleString(undefined, { maximumFractionDigits: 2 });
    }
    // if string already with currency, return as-is
    return s;
  }
}
