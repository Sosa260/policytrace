# PolicyTrace

[Try the live demo](https://aisosaotote.com/#search)

A BM25 search engine ranks eight fictional banking policies and shows the original passages with their reference IDs. Try a broad query to compare two sources.

## Run locally

Use Node.js 20 or newer. No packages, keys or network connection required.

    node search.test.mjs
    node --input-type=module -e "import {predict} from './search.mjs'; console.log(predict('How long do card refunds take?'))"

Input: Policy question. Output: a decision and an explanation. The model and synthetic fixtures are in search.mjs.

## Method and limits

BM25 uses k1 = 1.2 and b = 0.75 with a minimum score of 1. Scores are relative to this corpus. Lexical search can miss synonyms and does not generate answers.

The eight test cases check expected behaviour on examples and edge cases. They do not measure real world accuracy. Change the fixtures and rerun the tests to examine sensitivity.
