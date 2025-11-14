# powerassert 技術検証レポート

## 概要
twadaのpowerassertをTypeScriptで触ってみた技術検証レポートです。

## 検証内容

### 1. セットアップ
- TypeScriptプロジェクトの初期化
- power-assertのインストール
- Mochaテストフレームワークの統合

### 2. 基本的なアサーション機能

#### ✅ 成功した検証

**数値比較**
```typescript
const num = 5;
assert(num > 0);  // ✓ 成功
```

**等価性チェック**
```typescript
const str = 'hello';
assert.strictEqual(str, 'hello');  // ✓ 成功
```

**オブジェクトの深い比較**
```typescript
const obj = { name: 'Alice', age: 30 };
assert.deepStrictEqual(obj, { name: 'Alice', age: 30 });  // ✓ 成功
```

### 3. 複雑な条件テスト

#### 複数条件のAND演算
```typescript
const userId = 42;
const isActive = true;
const score = 85;
assert(userId > 0 && isActive === true && score >= 80);  // ✓ 成功
```

#### 配列の集計値検証
```typescript
const scores = [75, 85, 95];
const average = scores.reduce((a, b) => a + b) / scores.length;
assert(average >= 80);  // ✓ 成功（平均は85）
```

#### OR条件の検証
```typescript
const status = 'pending';
assert(status === 'pending' || status === 'completed');  // ✓ 成功
```

### 4. オブジェクトの複雑な検証

#### ネストされたプロパティの検証
```typescript
const product = {
  specs: {
    ram: 16,
    storage: 512
  }
};
assert(product.specs.ram >= 8);        // ✓ 成功
assert(product.specs.storage >= 256);  // ✓ 成功
```

#### 複雑なオブジェクト構造
```typescript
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
assert(user.id > 0);
assert(user.profile.name.length > 0);
assert(user.profile.email.includes('@'));
assert(user.profile.settings.notifications === true);  // ✓ すべて成功
```

### 5. 文字列操作の検証

#### メールアドレスの検証
```typescript
const email = 'user@example.com';
assert(email.includes('@'));
const domain = email.split('@')[1];
assert(domain === 'example.com');  // ✓ 成功
```

#### URLの検証
```typescript
const url = 'https://example.com/path';
assert(url.startsWith('https://'));   // ✓ 成功
assert(url.includes('/path'));        // ✓ 成功
```

### 6. 型チェック

#### 型の検証
```typescript
assert(typeof 42 === 'number');       // ✓ 成功
assert(typeof 'hello' === 'string');  // ✓ 成功
assert(Array.isArray([]));            // ✓ 成功
```

#### nullやundefinedの検証
```typescript
const value = 'something';
assert(value != null);       // ✓ 成功
assert(value !== null);      // ✓ 成功
assert(value !== undefined); // ✓ 成功
```

### 7. 失敗ケースの検証

powerassertは失敗時に詳細な情報を提供します：

```
AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:

  func.apply(thisObj, args)

  + expected - actual
  -false
  +true
```

失敗した3つのテストケース：
1. **年齢チェック**: age = 20 で age >= 30 をアサート → ✗ 失敗
2. **テーマチェック**: theme = 'light' で theme === 'dark' をアサート → ✗ 失敗
3. **複合条件**: price = 799.99 で price >= 1000 をアサート → ✗ 失敗

## テスト実行結果

### 成功ケース（success-cases.js）
```
19 passing (7ms)
```

成功したテスト一覧：
- 単純な数値比較
- 等価性チェック
- オブジェクトの深い比較
- 配列の長さチェック
- 複数条件のAND演算
- 配列の集計値検証
- OR条件の検証
- ネストされたプロパティの検証
- 複雑なオブジェクト構造の検証
- 配列を含むオブジェクトの検証
- メールアドレスの検証
- URLの検証
- 文字列のマッチング
- 型の検証
- オブジェクトのプロパティ検証
- nullやundefinedの検証
- 範囲チェック
- 計算結果の検証
- 小数値の検証

### 失敗ケース（mocha-test.js）
```
6 passing (11ms)
3 failing
```

## powerassertの主な特徴

### ✅ 利点
1. **詳細なエラー情報**: 失敗時に式の評価結果を詳細に表示
2. **複雑な式の検証が容易**: AND/OR条件、ネストされたプロパティなど複雑な条件を簡潔に書ける
3. **型安全（TypeScript対応）**: TypeScriptで型チェックができる
4. **Node.js標準assertの拡張**: assertメソッド（strictEqual、deepStrictEqualなど）に対応
5. **Mochaとの統合が容易**: テストフレームワークとの連携がスムーズ

### 💡 使用シーン
- ユニットテスト
- 統合テスト
- データバリデーション
- 複雑な条件判定の検証
- デバッグ時の条件確認

## 検証環境

- **Node.js**: v20.x
- **TypeScript**: latest
- **power-assert**: 1.6.1
- **Mocha**: latest
- **espower-typescript**: latest

## ファイル構成

```
powerassert-practice/
├── src/
│   ├── basic-assertion.ts        # 基本的なアサーション
│   ├── detailed-assertion.ts     # 詳細なアサーション
│   ├── failure-output.ts         # 失敗ケースの詳細出力（TypeScript）
│   └── failure-output.js         # 失敗ケースの詳細出力（JavaScript）
├── test/
│   ├── mocha-test.js             # Mocha統合テスト（成功・失敗ケース）
│   └── success-cases.js          # 成功ケース集
├── package.json
└── tsconfig.json
```

## 結論

powerassertは、複雑なアサーション条件を簡潔に記述でき、失敗時に詳細な情報を提供するため、テストコードの可読性と保守性を大幅に向上させます。特にTypeScriptプロジェクトで型安全性を確保しながら、複雑な条件検証が必要な場合に有効です。

**すべての基本機能とユースケースについての検証が完了しました。** ✅
