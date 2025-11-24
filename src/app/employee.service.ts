// employee.service.ts (update the Employee interface and sample data)
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Employee {
  id: number;
  name: string;
  role: string;
  email?: string;
  // new optional fields:
  imageUrl?: string;
  salary?: number | string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private STORAGE_KEY = 'demo_emps_v2';
  private _data = new BehaviorSubject<Employee[]>(this.load());
  readonly data$ = this._data.asObservable();

  private nextId(): number {
    const arr = this._data.getValue();
    return arr.length ? Math.max(...arr.map(e => e.id)) + 1 : 1;
  }

  private save(arr: Employee[]) {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(arr)); } catch {}
    this._data.next(arr);
  }

  private load(): Employee[] {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Employee[];
    } catch {}
    // fallback sample data with imageUrl & salary
    return [
      {
        id: 1,
        name: 'Sundar Pichai',
        role: 'Google CEO',
        email: 'sundar@example.com',
        salary: 10730000,
        imageUrl: 'https://s7d1.scene7.com/is/image/wbcollab/sundar_pichai_google_ceo-1?qlt=75&resMode=sharp2'
      },
      {
        id: 2,
        name: 'Striver',
        role: 'SDE-3',
        email: 'striver@example.com',
        salary: 500000,
        imageUrl: 'https://static.takeuforward.org/content/_striver.png'
      },
      {
        id: 3,
        name: 'Ada Lovelace',
        role: 'Engineer',
        email: 'ada@example.com',
        salary: 120000,
        imageUrl: 'https://images.unsplash.com/photo-1545996124-6c5c8a6bdb9b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'
      }
    ];
  }

  // CRUD
  getAll(): Observable<Employee[]> { return this.data$; }

  getById(id: number): Employee | undefined {
    return this._data.getValue().find(e => e.id === id);
  }

  create(emp: Omit<Employee, 'id'>) {
    const arr = [...this._data.getValue()];
    const newEmp: Employee = { id: this.nextId(), ...emp };
    arr.push(newEmp);
    this.save(arr);
    return newEmp;
  }

  update(id: number, patch: Partial<Employee>) {
    const arr = this._data.getValue().map(e => e.id === id ? { ...e, ...patch } : e);
    this.save(arr);
  }

  delete(id: number) {
    const arr = this._data.getValue().filter(e => e.id !== id);
    this.save(arr);
  }
}
