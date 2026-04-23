# Boki 3 Study

> 日商簿記3級試験対策 Webアプリ。全200問をカテゴリ別に学習できるドリル・模試・復習ツール。

## Features

- ドリルモード: カテゴリ別または全問をシャッフル出題
- 模擬試験: 20問ランダム抽出の本番シミュレーション
- 間違い復習: 誤答問題の自動記録と重点復習
- 統計表示: カテゴリ別正答率と全体の学習進捗を記録
- シャッフルON/OFF切り替え
- 進捗のローカルストレージ保存

## Contents

### Quiz (日商簿記3級)

全200問、6カテゴリ:

| カテゴリ | 問題数 |
|---|---|
| Knowledge (総合知識) | 73問 |
| Sho-mondai (小問) | 30問 |
| Account Transfer (仕訳) | 25問 |
| Financial Statements (財務諸表) | 25問 |
| Trial Balance (試算表) | 24問 |
| Inventory Methods (棚卸評価) | 23問 |

### クイズモード

- Drill: カテゴリ選択 -> 全問またはシャッフルで出題
- Exam: ランダム20問の模擬試験
- Review: 間違えた問題のみを復習

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS v4

## Usage

1. Clone the repository
2. `npm install`
3. `npm run dev`
4. Open http://localhost:5173

## Deployment

- Deploy to Vercel: Import repository -> Deploy

## License

MIT
