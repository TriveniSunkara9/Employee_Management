// src/app/createform/createform.component.ts
import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-createform',
  templateUrl: './createform.component.html',
  styleUrls: ['./createform.component.css']
})
export class CreateformComponent {
  @ViewChild('f') form!: NgForm;

  // model bound to inputs (used for review in modal)
  model = {
    firstName: '',
    lastName: '',
    username: '',
    city: '',
    state: '',
    zip: '',
    agree: false
  };

  // control flags
  submitted = false;       // true after clicking submit (shows validation)
  showConfirm = false;     // show/hide confirmation modal
  showSuccess = false;     // show success alert

  // Called when user clicks Submit on form
  onSubmit(form: NgForm) {
    this.submitted = true;

    // mark touched so validation messages appear
    form.control.markAllAsTouched();

    if (form.valid) {
      // open the confirmation modal for review
      this.showConfirm = true;
    } else {
      // keep showing validation errors
      this.showConfirm = false;
    }
  }

  // User pressed OK in confirmation modal
  confirmSubmit() {
    // Finalize submission (call API here if needed)
    this.showConfirm = false;
    this.showSuccess = true;

    // Clear form values and validation state
    if (this.form) {
      this.form.resetForm();
    }

    // Clear model just in case (resetForm already resets ngModel but keep safe)
    this.model = {
      firstName: '',
      lastName: '',
      username: '',
      city: '',
      state: '',
      zip: '',
      agree: false
    };
    this.submitted = false;

    // Optionally auto-hide success alert after 4 seconds
    setTimeout(() => this.showSuccess = false, 4000);
  }

  // User pressed Cancel in confirmation modal
  cancelConfirm() {
    this.showConfirm = false;
  }
}
