import assert from 'node:assert/strict';
import { exactAccountEmailListOptions } from '../src/service/email-list-query.js';

assert.deepEqual(exactAccountEmailListOptions({
    exactAccountEmail: '1',
    type: 'receive',
    accountEmail: ' User@Example.COM ',
    size: '99',
    emailId: '',
    timeSort: '',
}), {
    accountEmail: 'user@example.com',
    size: 50,
    emailId: 9999999999,
    timeSort: 0,
});

assert.equal(exactAccountEmailListOptions({
    type: 'receive',
    accountEmail: 'user@example.com',
}), null);

assert.equal(exactAccountEmailListOptions({
    exactAccountEmail: '1',
    type: 'send',
    accountEmail: 'user@example.com',
}), null);

assert.equal(exactAccountEmailListOptions({
    exactAccountEmail: '1',
    type: 'receive',
    accountEmail: 'not-an-email',
}), null);

assert.equal(exactAccountEmailListOptions({
    exactAccountEmail: '1',
    type: 'receive',
    accountEmail: 'user@example.com',
    subject: 'code',
}), null);
