import { Surgeon } from './Surgeon.js';

const surgeon1 = new Surgeon('Иван Петров', 15, true, 'Кардиохирург');
const surgeon2 = new Surgeon('Анна Сидорова', 8, true, 'Нейрохирург');

const doctors = [surgeon1, surgeon2];

doctors.forEach(doctor => {
  doctor.show();
  console.log('---');
});