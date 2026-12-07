import test from 'node:test';
import assert from 'node:assert/strict';

import { getProductBaseUrl } from '../src/lib/product-api.js';

test('uses dummyjson as default when env is not set', () => {
  const previous = process.env.DUMMY_BASE_URL;
  delete process.env.DUMMY_BASE_URL;

  try {
    assert.equal(getProductBaseUrl(), 'https://dummyjson.com');
  } finally {
    if (previous === undefined) {
      delete process.env.DUMMY_BASE_URL;
    } else {
      process.env.DUMMY_BASE_URL = previous;
    }
  }
});

test('uses env override when provided', () => {
  const previous = process.env.DUMMY_BASE_URL;
  process.env.DUMMY_BASE_URL = 'https://example.com';

  try {
    assert.equal(getProductBaseUrl(), 'https://example.com');
  } finally {
    if (previous === undefined) {
      delete process.env.DUMMY_BASE_URL;
    } else {
      process.env.DUMMY_BASE_URL = previous;
    }
  }
});
