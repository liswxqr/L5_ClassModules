import SubDepartment from './subdepartment.js';

const arr = [
  new SubDepartment(1, 'HR', true, 2),
  new SubDepartment(2, 'Development', true, 5)
];

arr.forEach((item, idx) => {
  console.log(`--- item ${idx} ---`);
  item.show();
});

const ref = arr[0].copy();
console.log('ref === arr[0]:', ref === arr[0]);

const cloned = SubDepartment.clone(arr[0]);
console.log('cloned === arr[0]:', cloned === arr[0]);
cloned.show();

arr[0].delete();
try { console.log(arr[0].id); }
catch(e){ console.error(e.message); }