import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
test('Tool Lab computes an engineering result with the migrated calculator', () => {
  const fields = Object.fromEntries(['formulaSelect', 'formulaInputs', 'calculateFormula', 'formulaResult', 'formulaGrid', 'formulaReference', 'engineeringConcepts'].map(id => [id, {}]));
  fields.formulaSelect.value = 'ohm';
  fields.formulaInputs.querySelectorAll = () => [
    {value: '12', dataset: {var: 'V'}},
    {value: '2', dataset: {var: 'I'}},
  ];
  const window = {};
  vm.runInNewContext(read('engineering/legacy-source/engineering-reference.js'), {
    window,
    document: {getElementById: id => fields[id]},
    fetch: async () => ({ok: true, json: async () => JSON.parse(read('engineering/formulas/engineering-formulas.json'))}),
  });
  fields.calculateFormula.onclick();
  assert.equal(fields.formulaResult.textContent, 'R = 6');
  assert.match(fields.engineeringConcepts.innerHTML, /Oscilloscope/);
});
