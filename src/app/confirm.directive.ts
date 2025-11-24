// confirm.directive.ts
import { Directive, HostListener, Output, EventEmitter } from '@angular/core';

@Directive({
  selector: '[appConfirm]'
})
export class ConfirmDirective {
  @Output() confirmed = new EventEmitter<void>();

  @HostListener('click', ['$event'])
  onClick(e: Event) {
    e.preventDefault();
    const ok = confirm('Are you sure?');
    if (ok) this.confirmed.emit();
  }
}
