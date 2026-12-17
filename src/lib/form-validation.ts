import { isValidPhone, normalizePhone } from './validation';

for (const form of document.querySelectorAll<HTMLFormElement>('#quoteForm, #contact-form')) {
  form.noValidate = true;
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([tabindex="-1"]), select, textarea'));
  function validate(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean {
    const value = field.value.trim();
    let error = '';
    if (field.required && !value) error = 'Completa este campo.';
    else if (value && field.type === 'tel' && !isValidPhone(value)) error = 'Introduce un teléfono dominicano válido, por ejemplo 809 555 0100.';
    else if (value && field.type === 'email' && field.validity.typeMismatch) error = 'Introduce un correo electrónico válido.';
    else if (value && (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) {
      const min = field.minLength;
      if (value && min > 0 && value.length < min) error = `Introduce al menos ${min} caracteres.`;
      else if (field.maxLength > 0 && value.length > field.maxLength) error = `Usa como máximo ${field.maxLength} caracteres.`;
    }
    const id = `${field.id}-error`;
    let message = document.getElementById(id);
    if (!message) { message = document.createElement('p'); message.id = id; message.className = 'text-sm text-red-700 mt-1'; field.parentElement?.after(message); }
    message.textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    field.setAttribute('aria-describedby', id);
    field.setCustomValidity(error);
    if (!error && value && field.type === 'tel') field.value = normalizePhone(value);
    return !error;
  }
  fields.forEach(field => { field.addEventListener('blur', () => validate(field)); field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') validate(field); }); });
  form.addEventListener('submit', event => {
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) { event.preventDefault(); event.stopImmediatePropagation(); invalid[0].focus(); }
  }, true);
}
