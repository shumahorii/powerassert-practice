import assert from 'power-assert';

// powerassertの詳細な出力を見るテスト
console.log('=== powerassertの詳細な出力テスト ===\n');

// 例1: 数値の比較チェーン
const userId = 42;
const isActiveUser = true;
const score = 85;

console.log('Test 1: 複数の条件チェーン');
assert(userId > 0 && isActiveUser === true && score >= 80);
console.log('✓ ユーザー検証 passed\n');

// 例2: 配列要素の検証
const scores = [75, 85, 95];
const averageScore = scores.reduce((a, b) => a + b) / scores.length;

console.log('Test 2: 平均スコアの検証');
assert(averageScore >= 80);
console.log('✓ 平均スコア検証 passed\n');

// 例3: オブジェクトのネストされたプロパティ
const product = {
  id: 1,
  name: 'Laptop',
  price: 999.99,
  specs: {
    cpu: 'Intel i7',
    ram: 16,
    storage: 512
  }
};

console.log('Test 3: 製品スペック検証');
assert(product.specs.ram >= 8);
assert(product.specs.storage >= 256);
console.log('✓ 製品スペック検証 passed\n');

// 例4: 文字列操作の検証
const email = 'user@example.com';
const domain = email.split('@')[1];

console.log('Test 4: メールドメイン検証');
assert(domain === 'example.com');
assert(domain.includes('example'));
console.log('✓ メールドメイン検証 passed\n');

console.log('=== すべてのテストが成功しました ===');
