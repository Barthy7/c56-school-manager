import { describe, expect, test, afterEach } from 'vitest';
import fs from 'node:fs';

import {
  loadTraineeData,
  saveTraineeData,
  loadCourseData,
  saveCourseData,
} from '../src/storage.js';

// Keep a copy of the original data
const originalTrainees = fs.readFileSync('./data/trainees.json', 'utf8');
const originalCourses = fs.readFileSync('./data/courses.json', 'utf8');

// Restore the original data after every test
afterEach(() => {
  fs.writeFileSync('./data/trainees.json', originalTrainees);
  fs.writeFileSync('./data/courses.json', originalCourses);
});

describe('Storage functions', () => {
  test('loads trainee data', () => {
    const trainees = loadTraineeData();

    expect(trainees).toHaveLength(2);
    expect(trainees[0].firstName).toBe('John');
  });

  test('saves trainee data', () => {
    const trainees = [{ id: 1, firstName: 'Alex', lastName: 'Brown' }];

    saveTraineeData(trainees);

    expect(loadTraineeData()).toEqual(trainees);
  });

  test('loads course data', () => {
    const courses = loadCourseData();

    expect(courses).toHaveLength(1);
    expect(courses[0].name).toBe('Intro to JavaScript');
  });

  test('saves course data', () => {
    const courses = [
      {
        id: 2,
        name: 'HTML',
        startDate: '2027-03-01',
        participants: [],
      },
    ];

    saveCourseData(courses);

    expect(loadCourseData()).toEqual(courses);
  });
});