// Demonstracijski podaci za raspored; kasnije zamijeniti pozivima na Django REST API.
// eventId povezuje raspored s događajem iz events.js (naziv, sport, lokacija).
export const teams = {
  gripe: {name:'Gripe', short:'MG', color:'#3d6b4f'},
  spinut: {name:'Spinut', short:'SP', color:'#8f9ea3'},
  bacvice: {name:'Bačvice', short:'BU', color:'#34548c'},
  lovret: {name:'Lovret', short:'LF', color:'#a9683a'},
  sirena: {name:'Sirena', short:'SI', color:'#4f7a87'},
  poljud: {name:'Poljud', short:'PB', color:'#10251f'},
  kman: {name:'Kman', short:'KM', color:'#6f5596'},
  mertojak: {name:'Mertojak', short:'ME', color:'#963f4b'},
};
export const periods = ['8.–15. siječnja', '16.–23. siječnja', '24.–31. siječnja'];
export const days = [
  {id:'d1', period:1, label:'Subota, 16. siječnja', today:true, eventId:1, matches:[
    {id:1, status:'Završeno', group:'Skupina A', home:'gripe', away:'spinut', score:[4,1]},
    {id:2, status:'Završeno', group:'Skupina A', home:'bacvice', away:'lovret', score:[2,2]},
    {id:3, status:'Završeno', group:'Skupina A', home:'gripe', away:'bacvice', score:[3,2], highlighted:true},
    {id:4, time:'13:00', group:'Skupina B', home:'sirena', away:'poljud'},
    {id:5, time:'14:00', group:'Skupina B', home:'kman', away:'mertojak'},
  ]},
  {id:'d2', period:1, label:'Subota, 23. siječnja', eventId:2, matches:[], publishNote:'Raspored se objavljuje 20. siječnja'},
];
// Redak: [tim, utakmice, pobjede, neriješeno, izgubljeno, gol-razlika, bodovi]
export const standings = {
  'Skupina A': [['gripe',1,1,0,0,'+3',3],['bacvice',1,0,1,0,'0',1],['lovret',1,0,1,0,'0',1],['spinut',1,0,0,1,'−3',0]],
  'Skupina B': [['sirena',0,0,0,0,'0',0],['poljud',0,0,0,0,'0',0],['kman',0,0,0,0,'0',0],['mertojak',0,0,0,0,'0',0]],
};
