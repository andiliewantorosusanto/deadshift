'use strict';
// Index zero is unused. A task is [kind, x, z, HUD label, optional seconds or count].
const lift = ['lift', 0, 13.65, 'Take the lift'];
const floors = [null,
  { title: 'RECEPTION', layout: 'lobby', tasks: [
    ['walk', 0, 0, 'Cross the park'],
    ['walk', 0, 13.4, 'Reach the north lift'],
  ] },
  { title: 'FIRE DOORS', layout: 'gates', tasks: [
    ['gate', 0, -5.55, 'Hold door 1', 5],
    ['gate', 0, 3.45, 'Hold door 2', 7],
    lift,
  ] },
  { title: 'LAUNDRY', layout: 'laundry', tasks: [
    ['jump', -3, -6, 'Jump onto cart 1'],
    ['jump', 3, 0, 'Jump onto cart 2'],
    ['jump', -2, 6, 'Jump onto cart 3'],
    lift,
  ] },
  { title: 'INFIRMARY', layout: 'infirmary', tasks: [
    ['rest', 0, 5, 'Recover & resupply', 30],
  ] },
  { title: 'ROOM SERVICE', layout: 'service', tasks: [
    ['take', -11, -5, 'Collect battery A'],
    ['drop', 0, 8, 'Deliver battery A'],
    ['take', 11, -5, 'Collect battery B'],
    ['drop', 0, 8, 'Deliver battery B'],
    lift,
  ] },
  { title: 'BALLROOM', layout: 'ballroom', tasks: [
    ['hunt', 0, 0, 'Clear the ballroom', 12],
    lift,
  ] },
  { title: 'BLACKOUT', layout: 'blackout', tasks: [
    ['hold', 11, -8, 'Restore east power', 4],
    ['hold', -11, 0, 'Restore west power', 4],
    ['hold', 11, 8, 'Restart the lift', 4],
    lift,
  ] },
  { title: 'MAINTENANCE', layout: 'maintenance', tasks: [
    ['jump', 5, -7, 'Mount the scaffold'],
    ['jump', 0, -2, 'Cross the vents'],
    ['jump', -5, 4, 'Reach the controls'],
    ['hold', 5, 9, 'Vent the smoke', 5],
    lift,
  ] },
  { title: 'QUARANTINE', layout: 'quarantine', tasks: [
    ['take', -9, -10, 'Find the override'],
    ['gate', 0, -5.55, 'Unlock quarantine', 7],
    ['take', 9, 0, 'Find the keycard'],
    ['gate', 0, 3.45, 'Unlock isolation', 8],
    lift,
  ] },
  { title: 'SKY LOUNGE', layout: 'lounge', tasks: [
    ['rest', 0, 5, 'Last chance to stock up', 25],
  ] },
  { title: 'PENTHOUSE', layout: 'penthouse', tasks: [
    ['hold', -10, 6, 'Power the transmitter', 5],
    ['hold', 10, -6, 'Align the antenna', 5],
    ['survive', 0, 0, 'Survive lockdown', 20],
    lift,
  ] },
  { title: 'ROOFTOP', layout: 'roof', tasks: [
    ['hold', -10, -6, 'Call the helicopter', 3],
    ['survive', 0, 3, 'Helicopter inbound', 35],
    ['board', 0, 1, 'Board the helicopter'],
  ] },
];
