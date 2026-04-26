import type { Term } from '../core/types';

export const terms: Term[] = [
  { id: 't1', term: '借方（かりかた）', reading: 'かりかた', definition: '勘定科目の左側。資産の増加・費用の発生を記録する側。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t2'], relatedQuestionIds: [] },
  { id: 't2', term: '貸方（かしかた）', reading: 'かしかた', definition: '勘定科目の右側。負債・資本の増加・収益の発生を記録する側。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t1'], relatedQuestionIds: [] },
  { id: 't3', term: '複式簿記（ふくしきぼき）', reading: 'ふくしきぼき', definition: 'すべての取引を借方と貸方の2つの側面から記録する簿記の方法。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t1', 't2'], relatedQuestionIds: [] },
  { id: 't4', term: '仕訳（しわけ）', reading: 'しわけ', definition: '取引を借方・貸方に分けて勘定科目と金額を決めること。簿記の基本作業。', category: 'sho-mondai', categoryLabel: '仕訳', relatedTermIds: ['t1', 't2', 't3'], relatedQuestionIds: [] },
  { id: 't5', term: '試算表（しさんひょう）', reading: 'しさんひょう', definition: 'すべての勘定残高や合計を一覧にした表。貸借平均の確認に使う。', category: 'trial-balance', categoryLabel: '試算表', relatedTermIds: ['t16', 't15'], relatedQuestionIds: [] },
  { id: 't6', term: '損益計算書（そんえきけいさんしょ）', reading: 'そんえきけいさんしょ', definition: '一定期間の収益と費用を対比して利益を計算する財務諸表。', category: 'financial-statements', categoryLabel: '財務諸表', relatedTermIds: ['t7'], relatedQuestionIds: [] },
  { id: 't7', term: '貸借対照表（たいしゃくたいしょうひょう）', reading: 'たいしゃくたいしょうひょう', definition: '一定時点の資産・負債・資本の状態を示す財務諸表（B/S）。', category: 'financial-statements', categoryLabel: '財務諸表', relatedTermIds: ['t6'], relatedQuestionIds: [] },
  { id: 't8', term: '売掛金（うりかけきん）', reading: 'うりかけきん', definition: '商品を掛けで売った場合に将来代金を受け取る権利。資産。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t9'], relatedQuestionIds: [] },
  { id: 't9', term: '買掛金（かいかけきん）', reading: 'かいかけきん', definition: '商品を掛けで買った場合に将来代金を支払う義務。負債。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t8'], relatedQuestionIds: [] },
  { id: 't10', term: '繰越商品（くりこししょうひん）', reading: 'くりこししょうひん', definition: '次期に繰り越す商品の棚卸高。資産に属する。', category: 'inventory-methods', categoryLabel: '棚卸資産', relatedTermIds: ['t11', 't12'], relatedQuestionIds: [] },
  { id: 't11', term: '先入先出法（せんにゅうせんだしほう）', reading: 'せんにゅうせんだしほう', definition: '先に受け入れたものから先に払い出したと仮定する棚卸資産の評価方法。', category: 'inventory-methods', categoryLabel: '棚卸資産', relatedTermIds: ['t12', 't10'], relatedQuestionIds: [] },
  { id: 't12', term: '移動平均法（いどうへいきんほう）', reading: 'いどうへいきんほう', definition: '払い出しの都度、在庫の平均単価を再計算する棚卸資産の評価方法。', category: 'inventory-methods', categoryLabel: '棚卸資産', relatedTermIds: ['t11', 't10'], relatedQuestionIds: [] },
  { id: 't13', term: '三分法（さんぶんぽう）', reading: 'さんぶんぽう', definition: '商品売買を「繰越商品」「仕入」「売上」の3勘定で処理する方法。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: ['t10'], relatedQuestionIds: [] },
  { id: 't14', term: '減価償却（げんかしょうきゃく）', reading: 'げんかしょうきゃく', definition: '固定資産の取得原価を使用期間にわたって費用配分する手続き。', category: 'knowledge', categoryLabel: '簿記の基礎', relatedTermIds: [], relatedQuestionIds: [] },
  { id: 't15', term: '合計試算表（ごうけいしさんひょう）', reading: 'ごうけいしさんひょう', definition: '各勘定の借方合計と貸方合計を集計した試算表。', category: 'trial-balance', categoryLabel: '試算表', relatedTermIds: ['t5', 't16'], relatedQuestionIds: [] },
  { id: 't16', term: '残高試算表（ざんだかしさんひょう）', reading: 'ざんだかしさんひょう', definition: '各勘定の借方残高と貸方残高を集計した試算表。', category: 'trial-balance', categoryLabel: '試算表', relatedTermIds: ['t5', 't15'], relatedQuestionIds: [] },
];
