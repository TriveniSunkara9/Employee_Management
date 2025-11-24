// search.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from './employee.service';
//import { Employee } from '../employee.service';

@Pipe({ name: 'search' })
export class SearchPipe implements PipeTransform {
  transform(items: Employee[]|null, term: string): Employee[] {
    if (!items) return [];
    if (!term) return items;
    const t = term.toLowerCase();
    return items.filter(i =>
      i.name.toLowerCase().includes(t) ||
      (i.role || '').toLowerCase().includes(t) ||
      (i.email || '').toLowerCase().includes(t)
    );
  }
}
