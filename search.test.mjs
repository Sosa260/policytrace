import assert from 'node:assert/strict'
import {predict} from './search.mjs'
const cases = [
  [
    "How long do card refunds take?",
    "Policy R1"
  ],
  [
    "pending transfer",
    "Policy T1"
  ],
  [
    "lost card",
    "Policy C1"
  ],
  [
    "cryptocurrency",
    "No strong match"
  ],
  [
    "locked account",
    "Policy A2"
  ],
  [
    "international transfer",
    "Policy T2"
  ],
  [
    "duplicate charges",
    "Policy R2"
  ],
  [
    "reset password",
    "Policy A1"
  ]
]
for (const [input, expected] of cases) assert.equal(predict(input)[0], expected, input)
console.log(cases.length, 'checks passed')
