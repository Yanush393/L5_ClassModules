import { Doctor } from './Doctor.js';

export class Surgeon extends Doctor {
  #specialization;

  constructor(name, experienceYears, isSurgeon, specialization) {
    super(name, experienceYears, isSurgeon);
    this.#specialization = specialization;
  }

  get specialization() {
    return this.#specialization;
  }

  set specialization(value) {
    this.#specialization = value;
  }


  show() {
    super.show();
    console.log(`Специализация: ${this.#specialization}`);
  }

  delete() {
    super.delete();
    console.log('Хирург удалён из системы');
  }

  copy() {
    return new Surgeon(
      this.name,
      this.experienceYears,
      this.isSurgeon,
      this.#specialization
    );
  }

  static clone(original) {
    return new Surgeon(
      original.name,
      original.experienceYears,
      original.isSurgeon,
      original.specialization
    );
  }
}