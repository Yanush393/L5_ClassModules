export class Doctor {
  #name;
  #experienceYears;
  #isSurgeon;

  constructor(name, experienceYears, isSurgeon) {
    this.#name = name;
    this.#experienceYears = experienceYears;
    this.#isSurgeon = isSurgeon;
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    this.#name = value;
  }

  get experienceYears() {
    return this.#experienceYears;
  }

  set experienceYears(value) {
    this.#experienceYears = value;
  }

  get isSurgeon() {
    return this.#isSurgeon;
  }

  set isSurgeon(value) {
    this.#isSurgeon = value;
  }

  show() {
    console.log(`Имя: ${this.#name}`);
    console.log(`Опыт (лет): ${this.#experienceYears}`);
    console.log(`Хирург: ${this.#isSurgeon ? 'Да' : 'Нет'}`);
  }

  delete() {
    Object.keys(this).forEach(key => {
      delete this[key];
    });
    console.log('Объект удалён');
  }

  copy() {
    return this;
  }

  #performSurgery() {
    if (this.#isSurgeon) {
      console.log(`${this.#name} проводит операцию.`);
    } else {
      console.log(`${this.#name} не хирург, операцию провести не может.`);
    }
  }

  trySurgery() {
    this.#performSurgery();
  }

  static clone(original) {
    return new Doctor(
      original.name,
      original.experienceYears,
      original.isSurgeon
    );
  }
}