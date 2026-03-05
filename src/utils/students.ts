// Centrálny zoznam študentov pre celú aplikáciu
export interface SharedStudent {
  id: string;
  name: string;
  email: string;
  labGroup: string;
}

export const ALL_STUDENTS: SharedStudent[] = [
  { id: '1', name: 'Ján Novák', email: 'jan.novak@tuke.sk', labGroup: 'Lab Group A' },
  { id: '2', name: 'Mária Kováčová', email: 'maria.kovacova@tuke.sk', labGroup: 'Lab Group A' },
  { id: '3', name: 'Peter Horváth', email: 'peter.horvath@tuke.sk', labGroup: 'Lab Group A' },
  { id: '4', name: 'Jana Malá', email: 'jana.mala@tuke.sk', labGroup: 'Lab Group B' },
  { id: '5', name: 'Martin Veľký', email: 'martin.velky@tuke.sk', labGroup: 'Lab Group B' },
  { id: '6', name: 'Eva Nová', email: 'eva.nova@tuke.sk', labGroup: 'Lab Group C' },
  { id: '7', name: 'Tomáš Starý', email: 'tomas.stary@tuke.sk', labGroup: 'Lab Group C' },
  { id: '8', name: 'Lucia Mladá', email: 'lucia.mlada@tuke.sk', labGroup: 'Lab Group C' },
  { id: '9', name: 'Alex Chen', email: 'alex.chen@tuke.sk', labGroup: 'Lab Group A' },
  { id: '10', name: 'Maria Rodriguez', email: 'maria.rodriguez@tuke.sk', labGroup: 'Lab Group A' },
  { id: '11', name: 'James Wilson', email: 'james.wilson@tuke.sk', labGroup: 'Lab Group B' },
  { id: '12', name: 'Sophie Laurent', email: 'sophie.laurent@tuke.sk', labGroup: 'Lab Group B' },
  { id: '13', name: 'David Kim', email: 'david.kim@tuke.sk', labGroup: 'Lab Group C' },
  { id: '14', name: 'Emma Schmidt', email: 'emma.schmidt@tuke.sk', labGroup: 'Lab Group C' },
  { id: '15', name: 'Lucas Silva', email: 'lucas.silva@tuke.sk', labGroup: 'Lab Group A' },
  { id: '16', name: 'Yuki Tanaka', email: 'yuki.tanaka@tuke.sk', labGroup: 'Lab Group C' },
];
