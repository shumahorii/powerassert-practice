const assert = require('power-assert');

describe('powerassert with Mocha', () => {

  describe('基本的なアサーション', () => {
    it('数値の比較が成功する', () => {
      const num = 5;
      assert(num > 0);
    });

    it('等価性のテストが成功する', () => {
      const str = 'hello';
      assert.strictEqual(str, 'hello');
    });

    it('オブジェクトの深い比較が成功する', () => {
      const obj = { name: 'Alice', age: 30 };
      assert.deepStrictEqual(obj, { name: 'Alice', age: 30 });
    });
  });

  describe('失敗ケース', () => {
    it('年齢が30以上（失敗ケース）', () => {
      const age = 20;
      try {
        assert(age >= 30);
      } catch (error) {
        console.log('\n失敗時の詳細出力:');
        console.log(error.message);
        throw error;
      }
    });

    it('ネストされたプロパティの比較（失敗ケース）', () => {
      const user = {
        profile: {
          settings: {
            theme: 'light'
          }
        }
      };
      try {
        assert(user.profile.settings.theme === 'dark');
      } catch (error) {
        console.log('\n失敗時の詳細出力:');
        console.log(error.message);
        throw error;
      }
    });

    it('複合条件（失敗ケース）', () => {
      const product = {
        price: 799.99,
        inStock: true
      };
      try {
        assert(product.price >= 1000 && product.inStock);
      } catch (error) {
        console.log('\n失敗時の詳細出力:');
        console.log(error.message);
        throw error;
      }
    });
  });

  describe('複雑な条件のテスト', () => {
    it('複数の条件チェーン', () => {
      const userId = 42;
      const isActive = true;
      const score = 85;
      assert(userId > 0 && isActive === true && score >= 80);
    });

    it('配列要素の検証', () => {
      const scores = [75, 85, 95];
      const average = scores.reduce((a, b) => a + b) / scores.length;
      assert(average >= 80);
    });

    it('オブジェクトのネストされたプロパティ', () => {
      const product = {
        specs: {
          ram: 16,
          storage: 512
        }
      };
      assert(product.specs.ram >= 8);
      assert(product.specs.storage >= 256);
    });
  });
});
