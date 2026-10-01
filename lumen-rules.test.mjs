import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { makePage } from '@lumen-seo/audit/testing';
import { myRule } from './lumen-rules.mjs';

const links = (n) => `<html><body>${'<a href="/x">l</a>'.repeat(n)}</body></html>`;

describe('my-rule', () => {
  it('fires over 500 links', async () => {
    const found = await myRule.check(makePage(links(501)), {});
    assert.equal(found.length, 1);
    assert.match(found[0].fixHint, /prune/);
  });

  it('stays silent at 500 or fewer', async () => {
    assert.equal((await myRule.check(makePage(links(500)), {})).length, 0);
  });
});
