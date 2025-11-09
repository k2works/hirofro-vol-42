# TypeScript Application

TypeScript アプリケーション開発環境。TDD により「動作するきれいなコード」を継続的に作成できる開発環境を提供します。

## 概要

このプロジェクトは、ソフトウェア開発の三種の神器（バージョン管理、テスティング、自動化）を実践するための TypeScript アプリケーション開発環境です。

## 前提条件

- Node.js 22 以降
- npm 10 以降

### Node.js バージョン管理

このプロジェクトは Node.js 22 を使用します。

**nvm を使用している場合：**

```bash
nvm use
```

**nodenv を使用している場合：**

```bash
# ディレクトリ移動時に自動的に適用されます
cd app
```

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 初期チェック実行

```bash
npm run setup
```

このコマンドは以下を実行します：

- 依存関係のインストール
- コードのリントと自動修正
- コードのフォーマット
- テストの実行

## 使用可能なコマンド

### テスト

```bash
# テスト実行
npm run test

# ウォッチモード（ファイル変更を監視）
npm run test:watch

# カバレッジ付きテスト実行
npm run test:coverage
```

### リント・フォーマット

```bash
# ESLint チェック
npm run lint

# ESLint 自動修正
npm run lint:fix

# Prettier フォーマット
npm run format

# Prettier チェック（CI 用）
npm run format:check
```

### Gulp タスク

```bash
# 品質チェック（lint + format + test）
npm run check

# Guard モード（ファイル監視による自動テスト）
npm run guard

# ファイル監視（チェックのみ）
npm run watch
```

### 開発サーバー

```bash
# 開発サーバー起動（Vite）
npm run dev

# プロダクションビルド
npm run build

# ビルドのプレビュー
npm run preview
```

## 開発ワークフロー

### 1. Guard モードでの開発

ファイル変更を自動的に監視し、リント・フォーマット・テストを実行します。

```bash
npm run guard
```

### 2. TDD サイクルの実践

1. **Red**: 失敗するテストを作成

```bash
# Guard が自動でテスト実行し、失敗を確認
```

2. **Green**: テストを通す最小限の実装

```bash
# Guard が自動でテスト実行し、成功を確認
```

3. **Refactor**: コードをリファクタリング

```bash
# Guard が自動でリント・フォーマット・テスト実行
```

4. **Commit**: 作業をコミット

```bash
git add .
git commit -m 'feat: 新機能を実装'
```

### 3. 品質チェック

```bash
# 全体的な品質チェック
npm run check

# カバレッジ確認
npm run test:coverage
```

## プロジェクト構成

```
app/
├── .dependency-cruiser.js  # 循環参照検知設定
├── .node-version           # Node.js バージョン指定（nodenv/asdf 用）
├── .nvmrc                  # Node.js バージョン指定（nvm 用）
├── .prettierrc             # Prettier 設定
├── eslint.config.js        # ESLint 設定
├── gulpfile.js             # Gulp タスク定義
├── package.json            # npm 設定
├── tsconfig.json           # TypeScript 設定
├── vitest.config.ts        # Vitest 設定
└── src/
    ├── fizz-buzz.ts        # サンプルコード
    └── fizz-buzz.test.ts   # サンプルテスト
```

## 技術スタック

### コア技術

- **TypeScript**: 静的型付けによる安全な開発
- **Vitest**: 高速なテストランナー
- **Vite**: 次世代フロントエンドツール

### 品質管理

- **ESLint**: 静的コード解析
  - 循環的複雑度: 7 以下
  - 認知的複雑度: 4 以下
  - SonarJS ルール適用
- **Prettier**: コードフォーマッター
- **dependency-cruiser**: 循環参照検知

### タスクランナー

- **Gulp**: タスク自動化
  - Guard 機能（ファイル監視）
  - 複合タスク実行

## コードカバレッジ

テストカバレッジの閾値は以下の通り設定されています：

- Branches: 80%
- Functions: 80%
- Lines: 80%
- Statements: 80%

## コード品質基準

### 循環的複雑度

- **制限値**: 7 以下
- **意味**: プログラムの制御フローの複雑さを測定

### 認知的複雑度

- **制限値**: 4 以下
- **意味**: コードを理解するために必要な認知負荷を測定

## IDE サポート

### IntelliJ IDEA / WebStorm

- テストの実行とデバッグ
- ESLint 統合
- Prettier 統合

### VS Code

推奨拡張機能：

- ESLint
- Prettier - Code formatter
- Vitest

## トラブルシューティング

### テストが実行されない

```bash
# node_modules を再インストール
rm -rf node_modules package-lock.json
npm install

# キャッシュをクリア
npm cache clean --force
```

### ESLint エラーが発生

```bash
# 自動修正を試行
npm run lint:fix

# 設定ファイルを確認
cat eslint.config.js
```

### TypeScript コンパイルエラー

```bash
# TypeScript 設定を確認
cat tsconfig.json

# 型定義を再インストール
npm install -D @types/node
```

## 参考資料

- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/)
- [Vitest 公式ドキュメント](https://vitest.dev/)
- [ESLint 公式ドキュメント](https://eslint.org/)
- [Prettier 公式ドキュメント](https://prettier.io/)
- [Conventional Commits](https://www.conventionalcommits.org/ja/)
- [ハンズオン](https://github.com/KantaiMishima/orval-hands-on)

## ライセンス

ISC
