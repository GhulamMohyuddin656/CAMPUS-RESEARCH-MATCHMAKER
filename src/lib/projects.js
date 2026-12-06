// Mock project data (Member 2 screens). Replace with a real API later.
export const PROJECTS = [
  { id: 'p1', title: 'Crop Disease Detection Using ML', short: 'Crop Disease Detection using ML', prof: 'Dr. Arshad', dept: 'Computer Science',
    skills: ['Python', 'Machine Learning'], hours: 8, sem: 1, gpa: '3.0', open: true,
    about: 'Build a model that spots early leaf disease in wheat and rice photos taken in Punjab fields. You will clean the image dataset, train a CNN in Python and report accuracy to Dr. Arshad every two weeks.',
    prereq: ['Completed a Data Structures course', 'Comfortable with Python and NumPy', 'Introductory Machine Learning course or equivalent'] },
  { id: 'p3', title: 'Campus Energy Usage Dashboard', short: 'Campus Energy Usage Dashboard', prof: 'Dr. Farah Khan', dept: 'Electrical Eng.',
    skills: ['Python', 'Data Viz'], hours: 6, sem: 2, gpa: '3.0', open: true,
    about: 'Collect hourly electricity readings from campus buildings and build a dashboard that shows where energy is wasted.',
    prereq: ['Basic Python', 'Interest in data visualisation'] },
  { id: 'p2', title: 'Urdu Sentiment Analysis Corpus', short: 'Urdu Sentiment Analysis Corpus', prof: 'Dr. Imran Ali', dept: 'Software Eng.',
    skills: ['NLP', 'Python'], hours: 10, sem: 1, gpa: '3.0', open: true,
    about: 'Help label and clean 20,000 Urdu tweets and news comments, then train a baseline sentiment model.',
    prereq: ['Reads Urdu comfortably', 'Basic Python'] },
  { id: 'p4', title: 'Library Footfall Prediction', short: 'Library Footfall Prediction', prof: 'Dr. Sana Malik', dept: 'Data Science',
    skills: ['Python', 'Statistics'], hours: 6, sem: 1, gpa: '3.2', open: false,
    about: 'Use two years of gate-entry counts to forecast how busy the central library will be during exams, so the library can plan opening hours and staff.',
    prereq: ['Statistics course'] },
];
export const ALL_SKILLS = ['Python', 'Machine Learning', 'Data Viz', 'NLP', 'Statistics', 'Web Dev'];
export const byId = (id) => PROJECTS.find((p) => p.id === id);

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const mySkills = () => read('crm_profile', null)?.skills ?? ['Python', 'Machine Learning'];
export const getSaved = () => read('crm_saved', []);
export const setSaved = (ids) => { try { localStorage.setItem('crm_saved', JSON.stringify(ids)); } catch { /* ignore */ } };
export const lastApplication = () => read('crm_last_app', { id: 'p1', status: 'Under Review', updated: '2 days ago' });
