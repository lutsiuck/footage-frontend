import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormControlInputComponent } from '../../../shared/components/form-control-input/form-control-input.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ITeam, ITeamUpdate } from '../../../shared/models/team.model';

@Component({
  selector: 'app-settings',
  imports: [
    ReactiveFormsModule,
    FormControlInputComponent,
    ButtonComponent
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsComponent {

  onUpdateTeam = output<ITeamUpdate | null>();

  team = input<ITeam | null>(null);

  teamForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    city: new FormControl('', [Validators.required, Validators.minLength(3)]),
  });

  formIsValid = signal<boolean>(true);
  logo = signal<File | null>(null);
  logo_url = signal<string>('');

  constructor() {
    effect(() => {
      this.teamForm.patchValue({
        name: this.team()?.name || '',
        city: this.team()?.city || '',
      });
    });
  }

  handleLogoChange(event: Event) {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (file) {
      this.logo.set(file);
      this.logo_url.set(URL.createObjectURL(file));
    }
  }

  submitForm() {
    if (this.teamForm.valid) {
      this.formIsValid.set(true);
      this.onUpdateTeam.emit({
        name: this.teamForm.value.name!,
        city: this.teamForm.value.city!,
        logo: this.logo(),
      });
    } else {
      this.teamForm.markAllAsTouched();
      this.formIsValid.set(false);
    }
  }
}
