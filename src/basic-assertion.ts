import assert from 'power-assert';

// 基本的なアサーション
console.log('=== 基本的なアサーション ===');

// 真偽値のテスト
const num = 5;
assert(num > 0, 'numは正の数');
console.log('✓ num > 0 passed');

// 等価性のテスト
const str = 'hello';
assert.strictEqual(str, 'hello');
console.log('✓ strictEqual passed');

// オブジェクトの比較
const obj = { name: 'Alice', age: 30 };
assert.deepStrictEqual(obj, { name: 'Alice', age: 30 });
console.log('✓ deepStrictEqual passed');

// 配列のテスト
const arr = [1, 2, 3];
assert(arr.length === 3);
console.log('✓ arr.length === 3 passed');

// 複雑な条件のテスト
const user = { id: 1, name: 'Bob', email: 'bob@example.com' };
assert(user.id > 0 && user.name.length > 0 && user.email.includes('@'));
console.log('✓ Complex condition passed');
