const assert = require('power-assert');

// powerassertの失敗時の詳細な出力を見るテスト
console.log('=== powerassertの失敗時の詳細な出力 ===\n');

// 失敗ケース1: 単純な比較
const age = 20;
console.log('失敗テスト1: 年齢が30以上かチェック');
try {
  assert(age >= 30);
} catch (error) {
  console.log('エラー出力:\n', error.message);
}

console.log('\n---\n');

// 失敗ケース2: オブジェクトのネストされたプロパティ
const user = {
  id: 1,
  profile: {
    name: 'Alice',
    email: 'alice@example.com',
    settings: {
      notifications: true,
      theme: 'light'
    }
  }
};

console.log('失敗テスト2: ユーザーのテーマが "dark" かチェック');
try {
  assert(user.profile.settings.theme === 'dark');
} catch (error) {
  console.log('エラー出力:\n', error.message);
}

console.log('\n---\n');

// 失敗ケース3: 配列の条件
const numbers = [10, 20, 30];
const sum = numbers.reduce((a, b) => a + b);

console.log('失敗テスト3: 合計が100以上かチェック');
try {
  assert(sum >= 100);
} catch (error) {
  console.log('エラー出力:\n', error.message);
}

console.log('\n---\n');

// 失敗ケース4: 複合条件
const product = {
  name: 'Laptop',
  price: 799.99,
  inStock: true
};

console.log('失敗テスト4: 商品が1000円以上かつ在庫ありかチェック');
try {
  assert(product.price >= 1000 && product.inStock);
} catch (error) {
  console.log('エラー出力:\n', error.message);
}

console.log('\n---\n');

// 成功するテストも追加
console.log('成功テスト: 年齢が10以上かチェック');
try {
  assert(age >= 10);
  console.log('✓ テスト成功!');
} catch (error) {
  console.log('エラー:', error.message);
}
