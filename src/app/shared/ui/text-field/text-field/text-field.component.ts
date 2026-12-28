import { Component, computed, forwardRef, input, signal } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { IonButton } from '@ionic/angular';

@Component({
  selector: 'app-text-field',
  templateUrl: './text-field.component.html',
  styleUrls: ['./text-field.component.scss'],
  imports: [IonButton],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextFieldComponent),
      multi: true,
    },
  ],
})
export class TextFieldComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly inputId = input.required<string>();
  readonly type = input<'text' | 'password' | 'email'>('text');
  readonly placeholder = input('');
  readonly autocomplete = input('off');
  readonly icon = input<'id' | 'lock' | null>(null);
  /** Message under the input (also makes the border red) */
  readonly error = input<string | null>(null);
  /** Red border without a message (for example when the form shows one banner) */
  readonly invalid = input(false);

  protected readonly value = signal('');
  protected readonly disabled = signal(false);
  protected readonly revealed = signal(false);

  protected readonly hasError = computed(() => this.invalid() || !!this.error());
  protected readonly inputType = computed(() => (this.type() === 'password' && this.revealed() ? 'text' : this.type()));

  protected readonly inputClass = computed(() => {
    const left = this.icon() ? 'pl-12' : 'pl-4';
    const right = this.type() === 'password' ? 'pr-14' : 'pr-4';
    const state = this.hasError()
      ? 'border-2 border-overdue focus:border-overdue focus:shadow-[0_0_0_4px_var(--status-overdue-bg)]'
      : 'border-[1.5px] border-app-input-border focus:border-app-primary focus:shadow-[0_0_0_4px_var(--color-focus-ring)]';
    return `${left} ${right} ${state}`;
  });

  // --- ControlValueAccessor: the 4 methods Angular forms call ---
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
    this.onChange(value);
  }

  protected onBlur(): void {
    this.onTouched();
  }

  protected toggleReveal(): void {
    this.revealed.update((r) => !r);
  }
}
