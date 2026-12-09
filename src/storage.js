import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  const data = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf8');
  return JSON.parse(data);
}

export function saveTraineeData(trainees) {
  fs.writeFileSync(TRAINEE_DATA_FILE_PATH, JSON.stringify(trainees, null, 2));
}

export function loadCourseData() {
  const data = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf8');
  return JSON.parse(data);
}

export function saveCourseData(courses) {
  fs.writeFileSync(COURSE_DATA_FILE_PATH, JSON.stringify(courses, null, 2));
}
