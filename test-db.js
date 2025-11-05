import { searchEntries } from './db.js'

async function test() {
  const result = await searchEntries('10K 0603');
  console.log(result);
}

test().catch(console.error);
