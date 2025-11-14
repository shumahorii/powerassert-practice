const assert = require('power-assert');

describe('powerassert - 意図的な失敗ケース', () => {

  describe('数値比較の失敗', () => {
    it('単純な数値比較の失敗', () => {
      const age = 20;
      assert(age >= 30, 'ユーザーは30歳以上である必要があります');
    });

    it('複合条件の失敗', () => {
      const score = 45;
      const minScore = 50;
      assert(score >= minScore);
    });
  });

  describe('オブジェクトプロパティの失敗', () => {
    it('ネストされたプロパティの失敗', () => {
      const user = {
        profile: {
          settings: {
            theme: 'light',
            notifications: true
          }
        }
      };
      assert(user.profile.settings.theme === 'dark');
    });

    it('オブジェクトの値が違う', () => {
      const product = {
        name: 'Laptop',
        price: 799.99,
        inStock: false
      };
      assert(product.price >= 1000 && product.inStock === true);
    });
  });

  describe('配列操作の失敗', () => {
    it('配列の長さが異なる', () => {
      const items = ['apple', 'banana'];
      assert(items.length === 5);
    });

    it('配列の平均値が条件を満たさない', () => {
      const scores = [30, 40, 50];
      const average = scores.reduce((a, b) => a + b) / scores.length;
      assert(average >= 80);
    });
  });

  describe('文字列操作の失敗', () => {
    it('メールアドレスの形式が違う', () => {
      const email = 'invalid-email-format';
      assert(email.includes('@') && email.includes('.com'));
    });

    it('文字列が一致しない', () => {
      const url = 'https://example.com';
      assert(url === 'https://google.com');
    });
  });

  describe('型チェックの失敗', () => {
    it('型が違う', () => {
      const value = '42';
      assert(typeof value === 'number');
    });

    it('配列ではない', () => {
      const data = { items: [1, 2, 3] };
      assert(Array.isArray(data));
    });
  });

  describe('複雑な条件の失敗', () => {
    it('複数の AND 条件が失敗', () => {
      const user = {
        id: 0,  // これが0なので失敗
        isActive: true,
        score: 85
      };
      assert(user.id > 0 && user.isActive === true && user.score >= 80);
    });

    it('OR条件では両方が false になる', () => {
      const status = 'unknown';
      assert(status === 'pending' || status === 'completed');
    });

    it('深くネストされたプロパティの失敗', () => {
      const data = {
        level1: {
          level2: {
            level3: {
              level4: {
                value: 10
              }
            }
          }
        }
      };
      assert(data.level1.level2.level3.level4.value === 100);
    });
  });

  describe('計算結果の失敗', () => {
    it('計算が間違っている', () => {
      const a = 10;
      const b = 20;
      const result = a + b;
      assert(result === 100);
    });

    it('割算の結果が違う', () => {
      const total = 100;
      const divisor = 3;
      const result = total / divisor;
      assert(result === 50);
    });
  });
});
