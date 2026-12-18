'use strict';
// Stable order. Append new entries to preserve existing runtime indices.
const types = [
  {
    id: "husk",
    name: "HUSK",
    hp: 90,
    pace: 1.18,
    height: 1,
    skin: 0,
    uniform: 0,
    build: 1,
    damage: 9,
    lean: 0.234,
    firstFloor: 1
  },
  {
    id: "feral",
    name: "FERAL",
    hp: 70,
    pace: 2.35,
    height: 0.94,
    skin: 1,
    uniform: 1,
    build: 0.89,
    damage: 7,
    lean: 0.39,
    firstFloor: 1
  },
  {
    id: "warden",
    name: "WARDEN",
    hp: 185,
    pace: 0.86,
    height: 1.07,
    skin: 3,
    uniform: 2,
    build: 1.14,
    damage: 18,
    lean: 0.234,
    firstFloor: 2
  },
  {
    id: "bloat",
    name: "BLOAT",
    hp: 145,
    pace: 1.1,
    height: 1.035,
    skin: 2,
    uniform: 3,
    build: 1.36,
    damage: 13,
    lean: 0.115,
    firstFloor: 4
  },
  {
    id: "reaper",
    name: "REAPER",
    hp: 125,
    pace: 1.85,
    height: 1.025,
    skin: 0,
    uniform: 1,
    build: 0.94,
    damage: 12,
    lean: 0.234,
    firstFloor: 6
  },
  {
    id:'skitter', name:'SKITTER', hp:25, pace:3.95, height:.71,
    skin:2, uniform:1, build:.79, damage:5, lean:.23, firstFloor:5
  },
  {
    id:'bellman', name:'BELLMAN', hp:330, pace:.67, height:1.18,
    skin:3, uniform:2, build:1.37, damage:24, lean:.145, firstFloor:8
  }
];
