import { samplePeople } from '../lib/sample-data';

const STORAGE_KEY = 'yomei-people';

function delay(result) {
  return new Promise((resolve) => setTimeout(() => resolve(result), 200));
}

function readFromStorage() {
  if (typeof window === 'undefined') {
    return [...samplePeople];
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(samplePeople));
    return [...samplePeople];
  }
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to parse people from storage', error);
    return [...samplePeople];
  }
}

function writeToStorage(data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const Person = {
  async list() {
    const data = readFromStorage();
    return delay(data);
  },

  async create(payload) {
    const people = readFromStorage();
    const now = new Date().toISOString();
    const newPerson = {
      ...payload,
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      created_date: now,
      updated_date: now,
      created_by: 'demo@yomei.app',
    };
    people.push(newPerson);
    writeToStorage(people);
    return delay(newPerson);
  },

  async update(id, payload) {
    const people = readFromStorage();
    const index = people.findIndex((person) => person.id === id);
    if (index === -1) throw new Error('Person not found');
    const now = new Date().toISOString();
    people[index] = {
      ...people[index],
      ...payload,
      id,
      updated_date: now,
    };
    writeToStorage(people);
    return delay(people[index]);
  },

  async find(id) {
    const people = readFromStorage();
    return delay(people.find((person) => person.id === id));
  },
};
