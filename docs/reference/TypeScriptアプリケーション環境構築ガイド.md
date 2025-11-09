# TypeScript アプリケーション環境構築ガイド

## 概要

本ガイドは、TypeScript アプリケーション開発環境をゼロから構築し、ソフトウェア開発の三種の神器（バージョン管理、テスティング、自動化）を実践するための手順書です。テスト駆動開発（TDD）により「動作するきれいなコード」を継続的に作成できる開発環境を整備します。

## 前提条件

- Node.js 18 以降がインストールされていること
- npm または yarn がインストールされていること
- Git がインストールされていること
- VS Code または WebStorm がインストールされていること（推奨）

## ソフトウェア開発の三種の神器

### 1. バージョン管理

#### Git の基本設定

```bash
# ユーザー設定
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# リポジトリの初期化
git init

# .gitignore の作成
echo "node_modules/" >> .gitignore
echo "dist/" >> .gitignore
echo "coverage/" >> .gitignore
echo ".env" >> .gitignore
echo ".DS_Store" >> .gitignore
```

#### コミットメッセージ規約（Conventional Commits）

```text
<タイプ>(<スコープ>): <タイトル>
<空行>
<ボディ>
<空行>
<フッタ>
```

**タイプの種類：**
- `feat`: 新機能の追加
- `fix`: バグ修正
- `docs`: ドキュメント変更のみ
- `style`: コードに影響を与えない変更（フォーマット等）
- `refactor`: 機能追加でもバグ修正でもないコード変更
- `perf`: パフォーマンスを改善するコード変更
- `test`: テストの追加や修正
- `chore`: ビルドプロセスやツール、ライブラリの変更

**例：**
```bash
git commit -m 'feat: ユーザー認証機能を追加'
git commit -m 'fix: ログイン時のバリデーションエラーを修正'
git commit -m 'refactor: FizzBuzz クラスのメソッド抽出'
```

### 2. テスティング

#### プロジェクトの初期化

```bash
# プロジェクトの初期化
npm init -y

# TypeScript の設定
npm install -D typescript @types/node
npx tsc --init
```

#### テストフレームワークのセットアップ

```bash
# Vitest とテスト関連パッケージのインストール
npm install -D vitest @vitest/coverage-v8 @types/node
```

#### package.json の設定

```json
{
  "name": "typescript-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "lint": "eslint . --ext .ts,.tsx",
    "lint:fix": "eslint . --ext .ts,.tsx --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "gulp": "gulp",
    "watch": "gulp watch",
    "guard": "gulp guard",
    "check": "gulp checkAndFix",
    "commit": "git add . && git commit",
    "setup": "npm install && npm run check"
  }
}
```

#### テストの基本構造

```typescript
// src/fizz-buzz.ts
export class FizzBuzz {
  private static readonly MAX_NUMBER = 100

  public static generate(number: number): string {
    const isFizz = number % 3 === 0
    const isBuzz = number % 5 === 0

    if (isFizz && isBuzz) return 'FizzBuzz'
    if (isFizz) return 'Fizz'
    if (isBuzz) return 'Buzz'

    return number.toString()
  }

  public static generateList(): string[] {
    return Array.from({ length: this.MAX_NUMBER }, (_, i) => this.generate(i + 1))
  }
}
```

```typescript
// src/fizz-buzz.test.ts
import { describe, it, expect } from 'vitest'
import { FizzBuzz } from './fizz-buzz'

describe('FizzBuzz', () => {
  describe('三の倍数の場合', () => {
    it('3を渡したら文字列Fizzを返す', () => {
      expect(FizzBuzz.generate(3)).toBe('Fizz')
    })
  })

  describe('五の倍数の場合', () => {
    it('5を渡したら文字列Buzzを返す', () => {
      expect(FizzBuzz.generate(5)).toBe('Buzz')
    })
  })

  describe('三と五の倍数の場合', () => {
    it('15を渡したら文字列FizzBuzzを返す', () => {
      expect(FizzBuzz.generate(15)).toBe('FizzBuzz')
    })
  })
})
```

#### TDD のサイクル

```bash
# Red: 失敗するテストを書く
npm run test

# Green: テストを通す最小限の実装
# コードを修正

# Refactor: リファクタリング
npm run test

# コミット
git add .
git commit -m 'feat: FizzBuzz 基本機能を実装'
```

### 3. 自動化

#### 静的コード解析

良いコードを書き続けるためにはコードの品質を維持していく必要があります。エピソード1では **テスト駆動開発** によりプログラムを動かしながら品質の改善していきました。出来上がったコードに対する品質チェックの方法として **静的コード解析** があります。

> 静的コード解析とは、プログラムを実行することなく、ソースコードを解析してバグや脆弱性、コーディング規約違反などを検出する手法です。
>
> — Wikipedia

TypeScript用 **静的コード解析** ツールとして [ESLint](https://eslint.org/) を使います。まず必要なパッケージをインストールしましょう。

```bash
$ npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin \
  eslint-config-prettier eslint-plugin-prettier eslint-plugin-sonarjs
```

次に、ESLint の設定ファイル `eslint.config.js` を作成します。

```javascript
import js from '@eslint/js'
import typescript from '@typescript-eslint/eslint-plugin'
import typescriptParser from '@typescript-eslint/parser'
import prettier from 'eslint-plugin-prettier'
import prettierConfig from 'eslint-config-prettier'
import sonarjs from 'eslint-plugin-sonarjs'

export default [
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    },
    plugins: {
      '@typescript-eslint': typescript,
      prettier,
      sonarjs
    },
    rules: {
      ...typescript.configs.recommended.rules,
      ...prettierConfig.rules,
      'prettier/prettier': 'error',
      // 循環的複雑度の制限 - 7を超える場合はエラー
      'complexity': ['error', { max: 7 }],
      // 認知的複雑度の制限 - 4を超える場合はエラー
      'sonarjs/cognitive-complexity': ['error', 4],
      // その他の推奨ルール
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'error'
    }
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-console': 'off'
    }
  },
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', '*.config.js']
  }
]
```

設定ファイルを作成したら、以下のコマンドで静的コード解析を実行します。

```bash
$ npm run lint
> app@0.0.0 lint
> eslint . --ext .ts,.tsx
```

なにかいろいろ出てきましたね。ESLintの詳細に関しては [ESLint ルールまとめ](https://qiita.com/mysticatea/items/f523dab04a25f617c87d)を参照ください。`--fix` オプションをつけて実施してみましょう。

```bash
$ npm run lint:fix
> app@0.0.0 lint:fix
> eslint . --ext .ts,.tsx --fix
```

また何やら出てきましたね。エラーメッセージを調べたところ、`array-learning.test.ts` の以下の学習用テストコードは書き方がよろしくないようですね。

```typescript
// ...
  it('selectメソッドで特定の条件を満たす要素だけを配列に入れて返す', () => {
    const numbers = [1.1, 2, 3.3, 4]
    const result = numbers.filter((n) => Number.isInteger(n))
    expect(result).toEqual([2, 4])
  })

  it('filterメソッドで特定の条件を満たす要素だけを配列に入れて返す', () => {
    const numbers = [1.1, 2, 3.3, 4]
    const result = numbers.filter((n) => Number.isInteger(n))
    expect(result).toEqual([2, 4])
  })
// ...
```

**説明用変数の導入** を使ってテストコードをリファクタリングしておきましょう。

```typescript
// ...
  it('selectメソッドで特定の条件を満たす要素だけを配列に入れて返す', () => {
    const numbers = [1.1, 2, 3.3, 4]
    const result = numbers.filter((n) => Number.isInteger(n))
    
    expect(result).toEqual([2, 4])
  })

  it('find_allメソッドで特定の条件を満たす要素だけを配列に入れて返す', () => {
    const numbers = [1.1, 2, 3.3, 4]
    const result = numbers.filter((n) => Number.isInteger(n))
    
    expect(result).toEqual([2, 4])
  })
// ...
```

再度確認します。チェックは通りましたね。

```bash
$ npm run lint
> app@0.0.0 lint
> eslint . --ext .ts,.tsx

$ # エラーなし
```

テストも実行して壊れていないかも確認しておきます。

```bash
$ npm run test
> app@0.0.0 test
> vitest run

 ✓ src/array-learning.test.ts (12 tests) 5ms
 ✓ src/fizz-buzz.test.ts (25 tests) 6ms

 Test Files  2 passed (2)
      Tests  37 passed (37)
   Start at  05:58:15
   Duration  5.44s (transform 142ms, setup 0ms, collect 252ms, tests 13ms, environment 7.88s, prepare 1.48s)
```

いちいち調べるのも手間なので自動で修正できるところは修正してもらいましょう。

```bash
$ npm run lint:fix
```

再度確認します。

```bash
$ npm run lint
> app@0.0.0 lint
> eslint . --ext .ts,.tsx

$ # エラーなし
```

まだ、自動修正できなかった部分があるかもしれませんが、この部分はチェック対象から外すことにしましょう。ESLintの設定ファイル `eslint.config.js` を確認して、必要に応じて除外設定を追加します。

```javascript
export default [
  // ...existing config...
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  }
]
```

再度チェックを実行します。

```bash
$ npm run lint
> app@0.0.0 lint
> eslint . --ext .ts,.tsx

$ # エラーなし
```

##### コード複雑度のチェック

ESLint の設定ファイルには、すでに **循環的複雑度** と **認知的複雑度** の制限が含まれています。これらの指標について説明します。

**循環的複雑度 (Cyclomatic Complexity)**

> 循環的複雑度(サイクロマティック複雑度)とは、ソフトウェア測定法の一つであり、コードがどれぐらい複雑であるかをメソッド単位で数値にして表す指標。

私たちの設定では、循環的複雑度を **7以下** に制限しています。

| 複雑度の範囲 | 意味 |
|------------|------|
| 1～10 | 低複雑度：管理しやすく、問題なし。 |
| 11～20 | 中程度の複雑度：リファクタリングを検討。 |
| 21～50 | 高複雑度：リファクタリングが強く推奨される。 |
| 51以上 | 非常に高い複雑度:コードを分割する必要がある。 |

**認知的複雑度 (Cognitive Complexity)**

> 認知的複雑度（Cognitive Complexity）
> プログラムを読む人の認知負荷を測るための指標のこと。コードの構造が「どれだけ頭を使う必要があるか」を定量的に評価する。循環的複雑度とは異なり、制御構造のネストやコードの流れの読みやすさに重点を置いている

私たちの設定では、認知的複雑度を **4以下** に制限しています。

| 複雑度の範囲 | 意味 |
|------------|------|
| 0～4 | 理解が非常に容易：リファクタリング不要。 |
| 5～14 | 中程度の難易度:改善が必要な場合もある。 |
| 15以上 | 理解が困難:コードの簡素化を検討するべき。 |

設定を確認したらESLintを実行してみましょう。

```bash
$ npm run lint
```

コード複雑度の制限により、以下の効果が得られます：

- **可読性向上**: 小さなメソッドは理解しやすい
- **保守性向上**: 変更の影響範囲が限定される
- **テスト容易性**: 個別機能のテストが簡単
- **自動品質管理**: 複雑なコードの混入を自動防止

このように、ESLintルールを活用することで、継続的にコード品質を保つことができます。

##### 循環参照の検知

循環参照を検知できるようにします。

> 循環参照（じゅんかんさんしょう）とは、複数の物体または情報が、相互の情報を参照し合ってループを成している状態のこと。循環参照が存在すると、コードの理解が困難になり、保守性が低下します。
>
> — Wikipedia

**dependency-cruiser** を使って循環参照を検知します。

```bash
$ npm i -D dependency-cruiser
$ npx depcruise --init
```

初期化コマンドを実行すると、`.dependency-cruiser.js` という設定ファイルが作成されます。以下のように編集して、循環参照の検知を有効にします。

```javascript
/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: '循環参照を禁止します',
      from: {},
      to: {
        circular: true
      }
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      comment: '使用されていないファイルを警告します',
      from: {
        orphan: true,
        pathNot: [
          '(^|/)\\.[^/]+\\.(js|cjs|mjs|ts|json)$', // ドットファイル
          '\\.d\\.ts$', // 型定義ファイル
          '(^|/)tsconfig\\.json$', // tsconfig
          '(^|/)(babel|webpack)\\.config\\.(js|cjs|mjs|ts|json)$' // 設定ファイル
        ]
      },
      to: {}
    }
  ],
  options: {
    doNotFollow: {
      path: 'node_modules'
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: 'tsconfig.json'
    },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default']
    },
    reporterOptions: {
      dot: {
        collapsePattern: 'node_modules/[^/]+'
      },
      archi: {
        collapsePattern: '^(node_modules|packages|src|lib|app|test)/[^/]+'
      }
    }
  }
}
```

循環参照をチェックするには、以下のコマンドを実行します。

```bash
$ npx depcruise src
```

循環参照が検出された場合は、以下のようなエラーメッセージが表示されます。

```bash
  error no-circular: src/module-a.ts → src/module-b.ts → src/module-a.ts
```

このエラーが表示された場合は、モジュールの依存関係を見直し、循環参照を解消する必要があります。

**循環参照を解消する一般的な方法：**

1. **依存性逆転の原則を適用**: インターフェースを導入して依存関係を逆転させる
2. **共通モジュールの抽出**: 両方が依存する部分を別のモジュールに抽出する
3. **レイヤーアーキテクチャの導入**: 明確な依存関係の方向性を定義する

可視化して依存関係を確認することもできます。

```bash
$ npx depcruise src --include-only "^src" --output-type dot | dot -T svg > dependency-graph.svg
```

これで依存関係のグラフが SVG 形式で生成されます。

セットアップができたのでここでコミットしておきましょう。

```bash
$ git add .
$ git commit -m 'chore: 静的コード解析セットアップ'
```

#### eslint.config.js の設定

```javascript
export default [
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module'
      }
    },
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      'prettier': require('eslint-plugin-prettier')
    },
    rules: {
      // 基本的なルール
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      
      // 循環的複雑度の制限（7以下を推奨）
      'complexity': ['error', { max: 7 }],
      
      // Prettier 統合
      'prettier/prettier': 'error'
    }
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  }
]
```

#### コードフォーマッタ（Prettier）

```bash
# Prettier のインストール
npm install -D prettier eslint-config-prettier eslint-plugin-prettier
```

#### .prettierrc の設定

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "endOfLine": "lf"
}
```

#### コードカバレッジ

Vitest に組み込まれたカバレッジ機能を使用：

```bash
# カバレッジの実行
npm run test:coverage
```

#### vitest.config.ts の設定

```typescript
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      reporter: ['text', 'html', 'json'],
      reportsDirectory: 'coverage',
      exclude: [
        'node_modules/**',
        'dist/**',
        '**/*.test.ts',
        '**/*.config.js',
        '**/*.config.ts',
        'src/main.ts'
      ],
      all: true,
      thresholds: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80
        }
      }
    }
  }
})
```

#### タスクランナー（Gulp）

```bash
# Gulp のインストール
npm install -D gulp gulp-shell
```

#### gulpfile.js の設定

```javascript
import { watch, series } from 'gulp'
import shell from 'gulp-shell'

// 基本タスク
export const test = shell.task(['npm run test'])
export const coverage = shell.task(['npm run test:coverage'])
export const lint = shell.task(['npm run lint'])
export const lintFix = shell.task(['npm run lint:fix'])
export const format = shell.task(['npm run format'])
export const formatCheck = shell.task(['npm run format:check'])
export const build = shell.task(['npm run build'])
export const dev = shell.task(['npm run dev'])

// 複合タスク
export const checkAndFix = series(lintFix, format, test)

// ファイル監視タスク（Guard機能）
export function guard() {
  console.log('🔍 Guard is watching for file changes...')
  console.log('Files will be automatically linted, formatted, and tested on change.')
  watch('src/**/*.ts', series(lintFix, format, test))
  watch('**/*.test.ts', series(test))
}

// ファイル監視タスク
export function watchFiles() {
  watch('src/**/*.ts', series(formatCheck, lint, test))
  watch('**/*.test.ts', series(test))
}

// デフォルトタスク
export default series(checkAndFix, guard)

// ウォッチタスクのエイリアス
export { watchFiles as watch }
```

## 開発ワークフロー

### 1. 環境のセットアップ

```bash
# プロジェクトの初期化
npm init -y

# 依存関係のインストール
npm install

# 初期チェック実行
npm run setup
```

### 2. 開発の開始

```bash
# Guard を起動（自動テスト・リント・フォーマット）
npm run guard

# 別ターミナルで開発サーバーを起動
npm run dev
```

### 3. TDD サイクルの実践

1. **Red**: 失敗するテストを作成
   ```bash
   # テストファイル作成・編集
   # Guard が自動でテスト実行し、失敗を確認
   ```

2. **Green**: テストを通す最小限の実装
   ```bash
   # 実装コードを作成
   # Guard が自動でテスト実行し、成功を確認
   ```

3. **Refactor**: コードをリファクタリング
   ```bash
   # コードを改善
   # Guard が自動でリント・フォーマット・テスト実行
   ```

4. **Commit**: 作業をコミット
   ```bash
   git add .
   git commit -m 'feat: 新機能を実装'
   ```

### 4. 品質チェック

```bash
# 全体的な品質チェック
npm run check

# カバレッジ確認
npm run test:coverage

# 静的解析
npm run lint

# フォーマットチェック
npm run format:check
```

## ベストプラクティス

### 1. テスト戦略

- **単体テスト**: 各機能の動作を検証
- **統合テスト**: 複数のコンポーネント間の協調を検証
- **E2E テスト**: ユーザーの視点から全体的な動作を検証

### 2. コード品質

- **循環的複雑度**: 7以下を維持
- **テストカバレッジ**: 80%以上を目標
- **ESLint ルール**: プロジェクトに応じてカスタマイズ

### 3. 継続的改善

- **定期的なリファクタリング**: 技術的負債の蓄積を防ぐ
- **コードレビュー**: チーム全体のコード品質向上
- **ツールのアップデート**: セキュリティと性能の維持

## トラブルシューティング

### よくある問題と解決法

#### 1. テストが実行されない

```bash
# node_modules を再インストール
rm -rf node_modules package-lock.json
npm install

# キャッシュをクリア
npm cache clean --force
```

#### 2. ESLint エラーが発生

```bash
# 自動修正を試行
npm run lint:fix

# 設定ファイルを確認
cat eslint.config.js
```

#### 3. TypeScript コンパイルエラー

```bash
# TypeScript 設定を確認
cat tsconfig.json

# 型定義を再インストール
npm install -D @types/node
```

## 参考資料

- [Conventional Commits](https://www.conventionalcommits.org/ja/)
- [Vitest 公式ドキュメント](https://vitest.dev/)
- [ESLint 公式ドキュメント](https://eslint.org/)
- [Prettier 公式ドキュメント](https://prettier.io/)
- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/)

このガイドに従って環境を構築することで、効率的で品質の高い TypeScript アプリケーション開発が可能になります。