const test = require('node:test');
const assert = require('node:assert/strict');
const { readRows, findHeader, extractCanadaStatus, toOfficialSet } = require('../src/importer');

test('CSV files are read into rows like a workbook', () => {
  const csv = '﻿Terminal ID,Name,Cash Balance,Last Communication,Last Withdrawal Date\r\n'
    + '00CA137514,"PAAKIZA, SUPERMARKET","3,360",10/22/26 12:06,2026-10-21\r\n';
  const rows = readRows(Buffer.from(csv, 'utf8'), 'terminals.csv');
  const hi = findHeader(rows);
  assert.equal(hi, 0);
  assert.equal(rows[1][0], '00CA137514');
  assert.equal(rows[1][1], 'PAAKIZA, SUPERMARKET');
  const set = toOfficialSet(extractCanadaStatus(rows[1], rows[hi]), true);
  assert.equal(set['official.cashBalance'], 3360);
  assert.equal(set['official.lastCommunication'], '10/22/26 12:06');
});
