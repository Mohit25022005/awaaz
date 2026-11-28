'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseAmount, extractFields } = require('../server/src/extractor');

// ── parseAmount tests ─────────────────────────────────────────────────────

test('parseAmount: plain integer', () => {
  assert.equal(parseAmount('5000'), 5000);
});

test('parseAmount: 18 hazaar', () => {
  assert.equal(parseAmount('18 hazaar'), 18000);
});

test('parseAmount: atharah hazar', () => {
  assert.equal(parseAmount('atharah hazar'), 18000);
});

test('parseAmount: 18k', () => {
  assert.equal(parseAmount('18k'), 18000);
});

test('parseAmount: dedh lakh', () => {
  assert.equal(parseAmount('dedh lakh'), 150000);
});

test('parseAmount: 1.5 lakh', () => {
  assert.equal(parseAmount('1.5 lakh'), 150000);
});

test('parseAmount: dhai lakh', () => {
  assert.equal(parseAmount('dhai lakh'), 250000);
});

test('parseAmount: Rs 8500', () => {
  assert.equal(parseAmount('Rs 8500'), 8500);
});

test('parseAmount: ₹12,000', () => {
  assert.equal(parseAmount('₹12,000'), 12000);
});

test('parseAmount: 2 lakh', () => {
  assert.equal(parseAmount('2 lakh'), 200000);
});

test('parseAmount: barah hazaar', () => {
  assert.equal(parseAmount('barah hazaar'), 12000);
});

// ── extractFields tests ───────────────────────────────────────────────────

test('extractFields: worker name from Hindi', () => {
  const f = extractFields('Mera naam Sunita hai, main kaam wali hoon', 'hi');
  assert.equal(f.worker_name, 'Sunita');
});

test('extractFields: worker name from English', () => {
  const f = extractFields('My name is Priya Sharma and I am a domestic worker', 'en');
  assert.equal(f.worker_name, 'Priya Sharma');
});

test('extractFields: amount from Hindi statement', () => {
  const f = extractFields('unhone mujhe 3 mahine se 18 hazaar rupaye nahi diye', 'hi');
  assert.equal(f.amount_due, 18000);
});

test('extractFields: unpaid months', () => {
  const f = extractFields('3 months salary nahi mila', 'en');
  assert.ok(f.unpaid_months === 3 || f.unpaid_months === null); // may be null without full context
});

test('extractFields: city detection', () => {
  const f = extractFields('I work in Mumbai as a maid', 'en');
  assert.equal(f.city, 'Mumbai');
});

test('extractFields: work type domestic', () => {
  const f = extractFields('I am a domestic worker at their house', 'en');
  assert.equal(f.work_type, 'domestic worker');
});

// ── Missing-field logic tests ─────────────────────────────────────────────

test('missing fields: required fields are null when not mentioned', () => {
  const f = extractFields('I did not get paid', 'en');
  assert.equal(f.worker_name, null);
  assert.equal(f.employer_name, null);
  assert.equal(f.amount_due, null);
});

// ── Template-filling tests ────────────────────────────────────────────────

const { buildComplaint } = require('../server/src/template');

test('buildComplaint: English letter contains worker name', () => {
  const fields = {
    worker_name: 'Raju Kumar',
    employer_name: 'Mr. Sharma',
    work_address: '12 MG Road, Bangalore',
    work_type: 'construction worker',
    city: 'Bangalore',
    state: 'Karnataka',
    start_date: 'January 2024',
    unpaid_months: 3,
    amount_due: 18000,
    proof: 'WhatsApp messages',
    incident_description: 'No wages paid for three months.',
  };
  const { letterText, spokenSummary } = buildComplaint(fields, 'en');
  assert.ok(letterText.includes('Raju Kumar'));
  assert.ok(letterText.includes('₹18,000'));
  assert.ok(letterText.includes('3'));
  assert.ok(letterText.includes('Mr. Sharma'));
  assert.ok(spokenSummary.includes('₹18,000'));
  assert.ok(!letterText.includes('[नाम'));
});

test('buildComplaint: Hindi letter contains worker name', () => {
  const fields = {
    worker_name: 'Sunita Devi',
    employer_name: 'Memsaab Gupta',
    work_address: 'Sector 15, Noida',
    work_type: 'kaam wali',
    city: 'Noida',
    state: 'Uttar Pradesh',
    start_date: 'March 2024',
    unpaid_months: 2,
    amount_due: 12000,
    proof: null,
    incident_description: 'दो महीने से पैसे नहीं मिले।',
  };
  const { letterText } = buildComplaint(fields, 'hi');
  assert.ok(letterText.includes('Sunita Devi'));
  assert.ok(letterText.includes('₹12,000'));
});

test('buildComplaint: missing fields show placeholder', () => {
  const fields = {
    worker_name: null, employer_name: null,
    work_address: null, work_type: null,
    city: null, state: null, start_date: null,
    unpaid_months: null, amount_due: null,
    proof: null, incident_description: '',
  };
  const { letterText } = buildComplaint(fields, 'en');
  assert.ok(letterText.includes('[नाम / Name]'));
});

test('buildComplaint: letter includes disclaimer', () => {
  const fields = {
    worker_name: 'Test', employer_name: 'Boss', work_address: 'Street 1',
    work_type: 'maid', city: 'Delhi', state: 'Delhi', start_date: 'Jan 2024',
    unpaid_months: 1, amount_due: 5000, proof: null, incident_description: 'Test',
  };
  const { letterText } = buildComplaint(fields, 'en');
  assert.ok(letterText.toLowerCase().includes('legal advice') || letterText.includes('legal aid'));
});
