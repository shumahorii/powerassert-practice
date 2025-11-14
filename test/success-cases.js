const assert = require('power-assert');

describe('powerassert - 成功ケース集', () => {

  describe('基本的なアサーション', () => {

    it('単純な数値比較', () => {
      const num = 5;
      assert(num > 0);
    });

    it('等価性チェック', () => {
      const str = 'hello';
      assert.strictEqual(str, 'hello');
    });

    it('オブジェクトの深い比較', () => {
      const obj = { name: 'Alice', age: 30 };
      assert.deepStrictEqual(obj, { name: 'Alice', age: 30 });
    });

    it('配列の長さチェック', () => {
      const arr = [1, 2, 3];
      assert(arr.length === 3);
    });
  });

  describe('複雑な条件テスト', () => {

    it('複数条件のAND演算', () => {
      const userId = 42;
      const isActive = true;
      const score = 85;
      assert(userId > 0 && isActive === true && score >= 80);
    });

    it('配列の集計値検証', () => {
      const scores = [75, 85, 95];
      const average = scores.reduce((a, b) => a + b) / scores.length;
      assert(average >= 80);
    });

    it('OR条件の検証', () => {
      const status = 'pending';
      assert(status === 'pending' || status === 'completed');
    });
  });

  describe('オブジェクトの検証', () => {

    it('ネストされたプロパティの検証', () => {
      const product = {
        id: 1,
        name: 'Laptop',
        specs: {
          cpu: 'Intel i7',
          ram: 16,
          storage: 512
        }
      };
      assert(product.specs.ram >= 8);
      assert(product.specs.storage >= 256);
    });

    it('複雑なオブジェクト構造の検証', () => {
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
      assert(user.profile.settings.notifications === true);
    });

    it('配列を含むオブジェクトの検証', () => {
      const company = {
        name: 'Tech Corp',
        employees: ['Alice', 'Bob', 'Charlie'],
        offices: {
          locations: ['Tokyo', 'New York', 'London']
        }
      };
      assert(company.employees.length === 3);
      assert(company.offices.locations.length === 3);
      assert(company.employees[0] === 'Alice');
    });
  });

  describe('文字列操作の検証', () => {

    it('メールアドレスの検証', () => {
      const email = 'user@example.com';
      assert(email.includes('@'));
      const domain = email.split('@')[1];
      assert(domain === 'example.com');
    });

    it('URLの検証', () => {
      const url = 'https://example.com/path';
      assert(url.startsWith('https://'));
      assert(url.includes('/path'));
    });

    it('文字列のマッチング', () => {
      const text = 'Hello World';
      assert(text.toUpperCase() === 'HELLO WORLD');
      assert(text.toLowerCase() === 'hello world');
    });
  });

  describe('型チェック', () => {

    it('型の検証', () => {
      const value = 42;
      assert(typeof value === 'number');

      const str = 'hello';
      assert(typeof str === 'string');

      const arr = [];
      assert(Array.isArray(arr));
    });

    it('オブジェクトのプロパティ検証', () => {
      const obj = { prop: 'value' };
      assert(obj.hasOwnProperty('prop'));
      assert(!obj.hasOwnProperty('missing'));
    });

    it('nullやundefinedの検証', () => {
      const value = 'something';
      assert(value != null);
      assert(value !== null);
      assert(value !== undefined);
    });
  });

  describe('数値の検証', () => {

    it('範囲チェック', () => {
      const age = 25;
      assert(age >= 0 && age <= 150);
    });

    it('計算結果の検証', () => {
      const a = 10;
      const b = 20;
      const sum = a + b;
      assert(sum === 30);
      assert(sum > 25);
    });

    it('小数値の検証', () => {
      const price = 19.99;
      assert(price > 0);
      assert(price < 100);
    });
  });
});
