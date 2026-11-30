const assert=require("node:assert/strict");
const {pageItems}=require("../components/basic.js");
assert.deepEqual(pageItems(1,0),[]);
assert.deepEqual(pageItems(1,3),[1,2,3]);
assert.deepEqual(pageItems(1,10),[1,2,3,4,5,"…",10]);
assert.deepEqual(pageItems(5,10),[1,"…",4,5,6,"…",10]);
assert.deepEqual(pageItems(10,10),[1,"…",6,7,8,9,10]);
console.log("Pagination window checks passed");