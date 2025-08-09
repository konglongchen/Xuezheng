export const subjects = [
  { id: 'yuwen',  name: '语文',    color: 'coral' },
  { id: 'math',   name: '数学',    color: 'primary' },
  { id: 'english',name: '英语',    color: 'mint' },
  { id: 'history',name: '历史',    color: 'softBlue' },
  { id: 'politics',name:'政治',    color: 'sky' },
  { id: 'geo',    name: '地理',    color: 'accent' }
];

export const todayTasks = [
  { id: 1, subject: 'yuwen', title: '背诵第5单元生字', estimated: 20, done: false },
  { id: 2, subject: 'math', title: '做几何练习 5 题', estimated: 40, done: true },
  { id: 3, subject: 'english', title: '朗读并记笔记（短文）', estimated: 30, done: false },
  { id: 4, subject: 'history', title: '梳理唐代年表', estimated: 25, done: false },
];

export const weeklyStudy = {
  yuwen:  [30, 45, 20, 60, 50, 40, 35],
  math:   [60, 80, 40, 30, 90, 70, 50],
  english:[25, 35, 15, 45, 30, 20, 25],
  history:[20, 10, 30, 40, 35, 25, 20],
  politics:[15, 20, 10, 25, 30, 18, 22],
  geo:    [10, 20, 40, 50, 30, 35, 28],
};

export const weeklyTarget = {
  yuwen:  300,
  math:   420,
  english:240,
  history:200,
  politics:180,
  geo:    200
};