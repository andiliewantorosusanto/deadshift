'use strict';
// Index zero is unused. A task is [kind, x, z, HUD label, optional seconds or count].
const stairs = ['stairs', 0, 15, 'Climb the fire stairs'];
function crossing(sign){
 return [
  ['jump',-2*sign,-9,sign>0?'Climb the service cart':'Mount the scaffold'],
  ['jump',-2*sign,-5.6,sign>0?'Balance on the steam line':'Cross the suspended truss'],
  ['jump',.5*sign,-3,'Cross the duct'],
  ['jump',3*sign,-.65,sign>0?'Drop onto the manifold':'Drop onto the steam pipe'],
  ['jump',3*sign,3,'Reach the upper catwalk']
 ]
}
const floors = [null,
  { title: 'RECEPTION', layout: 'lobby', tasks: [
    ['walk', 0, 0, 'Cross the park'],
    stairs,
  ] },
  { title: 'FIRE DOORS', layout: 'gates', tasks: [
    ['gate', 0, -5.55, 'Hold door 1', 5],
    ['gate', 0, 3.45, 'Hold door 2', 7],
    stairs,
  ] },
  { title: 'LAUNDRY', layout: 'laundry', tasks: [
    ...crossing(1),
    stairs,
  ] },
  { title: 'INFIRMARY', layout: 'infirmary', tasks: [
    ['rest', 0, 5, 'Recover & resupply', 30], stairs,
  ] },
  { title: 'ROOM SERVICE', layout: 'service', tasks: [
    ['walk',12,-10,'Pass the east bell desk'],
    ['take',-11,0,'Find the suite key'],
    ['drop',11,10,'Unlock the guest gallery'],
    stairs,
  ] },
  { title: 'BALLROOM', layout: 'ballroom', tasks: [
    ['hunt', 0, 0, 'Clear the ballroom', 12],
    stairs,
  ] },
  { title: 'BLACKOUT', layout: 'blackout', tasks: [
    ['hold', 11, -8, 'Restore east power', 4],
    ['hold', -11, 0, 'Restore west power', 4],
    ['hold', 11, 8, 'Restore stair power', 4],
    stairs,
  ] },
  { title: 'MAINTENANCE', layout: 'maintenance', tasks: [
    ...crossing(-1),
    ['hold', 5, 9, 'Vent the smoke', 5],
    stairs,
  ] },
  { title: 'QUARANTINE', layout: 'quarantine', tasks: [
    ['take', -9, -10, 'Find the override'],
    ['gate', 0, -5.55, 'Unlock quarantine', 7],
    ['take', 9, 0, 'Find the keycard'],
    ['gate', 0, 3.45, 'Unlock isolation', 8],
    stairs,
  ] },
  { title: 'SKY LOUNGE', layout: 'lounge', tasks: [
    ['rest', 0, 5, 'Last chance to stock up', 25], stairs,
  ] },
  { title: 'PENTHOUSE', layout: 'penthouse', tasks: [
    ['walk', -12, 10, 'Cross the west gallery'],
    ['take', 12, -10, 'Collect the radio'],
    ['drop',12,11,'Connect the rooftop antenna'],
    stairs,
  ] },
  { title: 'ROOFTOP', layout: 'roof', tasks: [
    ['hold', -10, -6, 'Call the helicopter', 3],
    ['survive', 0, 3, 'Helicopter inbound', 35],
    ['board', 0, 1, 'Board the helicopter'],
  ] },
];

