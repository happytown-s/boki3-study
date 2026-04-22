import { useState, useEffect, useCallback } from 'react'
import questions from './data/boki3.json'

type Option = { text: string; correct: boolean }
type Question = {
  category: string
  question: string
  options: Option[]
  explanation: string
}

const CATEGORIES = [
  'all',
  '\u4ED5\u8A33\u306E\u57FA\u672C',
  '\u73FE\u91D1\u30FB\u9818\u91D1',
  '\u58F2\u639B\u91D1\u30FB\u8CB7\u639B\u91D1',
  '\u6709\u4FA1\u8A3C\u5238',
  '\u56FA\u5B9A\u8CC7\u7523',
  '\u6C7A\u7B97\u6574\u7406',
] as const

type Category = (typeof CATEGORIES)[number]

const CATEGORY_LABELS: Record<string, string> = {
  all: '\u5168\u30AB\u30C6\u30B4\u30EA',
  '\u4ED5\u8A33\u306E\u57FA\u672C': '\u4ED5\u8A33\u306E\u57FA\u672C',
  '\u73FE\u91D1\u30FB\u9818\u91D1': '\u73FE\u91D1/\u9818\u91D1',
  '\u58F2\u639B\u91D1\u30FB\u8CB7\u639B\u91D1': '\u58F2\u639B/\u8CB7\u639B',
  '\u6709\u4FA1\u8A3C\u5238': '\u6709\u4FA1\u8A3C\u5238',
  '\u56FA\u5B9A\u8CC7\u7523': '\u56FA\u5B9A\u8CC7\u7523',
  '\u6C7A\u7B97\u6574\u7406': '\u6C7A\u7B97\u6574\u7406',
}

type Mode = 'menu' | 'drill' | 'exam' | 'review' | 'stats'

interface Stats {
  totalAnswered: number
  totalCorrect: number
  categoryStats: Record<string, { answered: number; correct: number }>
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function loadStats(): Stats {
  try {
    const s = localStorage.getItem('boki3-stats')
    return s
      ? JSON.parse(s)
      : { totalAnswered: 0, totalCorrect: 0, categoryStats: {} }
  } catch {
    return { totalAnswered: 0, totalCorrect: 0, categoryStats: {} }
  }
}

function saveStats(stats: Stats) {
  localStorage.setItem('boki3-stats', JSON.stringify(stats))
}

function loadWrongIds(): number[] {
  try {
    const w = localStorage.getItem('boki3-quiz-wrong')
    return w ? JSON.parse(w) : []
  } catch {
    return []
  }
}

function saveWrongIds(ids: number[]) {
  localStorage.setItem('boki3-quiz-wrong', JSON.stringify(ids))
}

function allQuestions(): Question[] {
  return questions as Question[]
}

export default function App() {
  const [mode, setMode] = useState<Mode>('menu')
  const [category, setCategory] = useState<Category>('all')
  const [shuffleOn, setShuffleOn] = useState(true)
  const [pool, setPool] = useState<Question[]>([])
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [stats, setStats] = useState<Stats>(loadStats)

  const [examScore, setExamScore] = useState({ correct: 0, total: 0 })
  const [_sessionCorrect, setSessionCorrect] = useState(0)
  const [_sessionTotal, setSessionTotal] = useState(0)

  useEffect(() => {
    saveStats(stats)
  }, [stats])

  const filteredQuestions = useCallback(
    (cat: Category): Question[] => {
      const all = allQuestions()
      if (cat === 'all') return all
      return all.filter((q) => q.category === cat)
    },
    []
  )

  const startDrill = useCallback(() => {
    const qs = filteredQuestions(category)
    setPool(shuffleOn ? shuffleArray(qs) : qs)
    setIdx(0)
    setSelected(null)
    setSessionCorrect(0)
    setSessionTotal(0)
    setMode('drill')
  }, [category, shuffleOn, filteredQuestions])

  const startExam = useCallback(() => {
    const qs = filteredQuestions(category)
    const picked = shuffleArray(qs).slice(0, Math.min(20, qs.length))
    setPool(picked)
    setIdx(0)
    setSelected(null)
    setExamScore({ correct: 0, total: picked.length })
    setMode('exam')
  }, [category, filteredQuestions])

  const startReview = useCallback(() => {
    const wrongIds = loadWrongIds()
    const all = allQuestions()
    const wrongQs = wrongIds
      .map((id) => all[id])
      .filter(Boolean)
    if (wrongQs.length === 0) return
    setPool(shuffleOn ? shuffleArray(wrongQs) : wrongQs)
    setIdx(0)
    setSelected(null)
    setSessionCorrect(0)
    setSessionTotal(0)
    setMode('review')
  }, [shuffleOn])

  const handleAnswer = useCallback(
    (optionIdx: number) => {
      if (selected !== null) return
      setSelected(optionIdx)

      const q = pool[idx]
      const qIdx = allQuestions().indexOf(q)
      const isCorrect = q.options[optionIdx].correct

      setStats((prev) => {
        const cs = prev.categoryStats[q.category] || {
          answered: 0,
          correct: 0,
        }
        return {
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          categoryStats: {
            ...prev.categoryStats,
            [q.category]: {
              answered: cs.answered + 1,
              correct: cs.correct + (isCorrect ? 1 : 0),
            },
          },
        }
      })

      if (mode === 'exam') {
        setExamScore((prev) => ({
          correct: prev.correct + (isCorrect ? 1 : 0),
          total: prev.total,
        }))
      } else {
        setSessionCorrect((c) => c + (isCorrect ? 1 : 0))
        setSessionTotal((t) => t + 1)
      }

      if (!isCorrect) {
        const wrongIds = loadWrongIds()
        if (!wrongIds.includes(qIdx)) {
          saveWrongIds([...wrongIds, qIdx])
        }
      } else {
        const wrongIds = loadWrongIds()
        if (wrongIds.includes(qIdx)) {
          saveWrongIds(wrongIds.filter((id) => id !== qIdx))
        }
      }
    },
    [selected, pool, idx, mode]
  )

  const nextQuestion = useCallback(() => {
    if (mode === 'exam' && idx >= pool.length - 1) {
      setMode('stats')
      return
    }
    if (idx >= pool.length - 1) {
      setMode('menu')
      return
    }
    setIdx((i) => i + 1)
    setSelected(null)
  }, [mode, idx, pool.length])

  const q = pool[idx]
  const wrongCount = loadWrongIds().length

  // --- Render ---

  if (mode === 'menu') {
    return (
      <div className="min-h-screen p-4 max-w-lg mx-auto">
        <header className="text-center py-6">
          <h1 className="text-3xl font-bold" style={{ color: '#4caf50' }}>
            Boki 3 Study
          </h1>
          <p className="text-sm mt-1" style={{ color: '#8bc34a' }}>
            Level 3 Bookkeeping
          </p>
        </header>

        <div className="mb-4">
          <label className="block text-sm mb-2 text-gray-400">Category</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor:
                    category === c ? '#4caf50' : '#1a1a3e',
                  color: category === c ? '#0f0f23' : '#ccc',
                  border: `1px solid ${category === c ? '#4caf50' : '#2a2a5e'}`,
                }}
              >
                {CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setShuffleOn(!shuffleOn)}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{
              backgroundColor: shuffleOn ? '#4caf50' : '#1a1a3e',
              color: shuffleOn ? '#0f0f23' : '#ccc',
              border: `1px solid ${shuffleOn ? '#4caf50' : '#2a2a5e'}`,
            }}
          >
            {shuffleOn ? 'Shuffle ON' : 'Shuffle OFF'}
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={startDrill}
            className="w-full py-4 rounded-xl text-lg font-bold transition-colors"
            style={{
              backgroundColor: '#4caf50',
              color: '#0f0f23',
            }}
          >
            Drill ({filteredQuestions(category).length} Q)
          </button>

          <button
            onClick={startExam}
            className="w-full py-4 rounded-xl text-lg font-bold transition-colors"
            style={{
              backgroundColor: '#2e7d32',
              color: '#e0e0e0',
            }}
          >
            Exam (20 Random)
          </button>

          <button
            onClick={startReview}
            disabled={wrongCount === 0}
            className="w-full py-4 rounded-xl text-lg font-bold transition-colors disabled:opacity-40"
            style={{
              backgroundColor: wrongCount > 0 ? '#1b5e20' : '#1a1a3e',
              color: wrongCount > 0 ? '#e0e0e0' : '#555',
              border: `1px solid ${wrongCount > 0 ? '#2e7d32' : '#2a2a5e'}`,
            }}
          >
            Review ({wrongCount} wrong)
          </button>

          <button
            onClick={() => setMode('stats')}
            className="w-full py-3 rounded-xl text-base font-medium transition-colors"
            style={{
              backgroundColor: '#1a1a3e',
              color: '#8bc34a',
              border: '1px solid #2a2a5e',
            }}
          >
            Stats
          </button>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: '#555' }}>
          Total: {allQuestions().length} questions
        </p>
      </div>
    )
  }

  if (mode === 'stats') {
    const pct =
      stats.totalAnswered > 0
        ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
        : 0

    return (
      <div className="min-h-screen p-4 max-w-lg mx-auto">
        <header className="text-center py-6">
          <h2 className="text-2xl font-bold" style={{ color: '#4caf50' }}>
            Stats
          </h2>
        </header>

        {examScore.total > 0 && (
          <div
            className="rounded-xl p-4 mb-4 text-center"
            style={{ backgroundColor: '#1a1a3e' }}
          >
            <p className="text-sm text-gray-400 mb-1">Last Exam</p>
            <p className="text-3xl font-bold" style={{ color: '#8bc34a' }}>
              {examScore.correct} / {examScore.total}
            </p>
            <p className="text-sm mt-1" style={{ color: '#4caf50' }}>
              {Math.round((examScore.correct / examScore.total) * 100)}%
            </p>
          </div>
        )}

        <div
          className="rounded-xl p-4 mb-4 text-center"
          style={{ backgroundColor: '#1a1a3e' }}
        >
          <p className="text-sm text-gray-400 mb-1">Overall</p>
          <p className="text-3xl font-bold" style={{ color: '#4caf50' }}>
            {pct}%
          </p>
          <p className="text-sm mt-1 text-gray-400">
            {stats.totalCorrect} / {stats.totalAnswered}
          </p>
        </div>

        <div
          className="rounded-xl p-4 mb-4"
          style={{ backgroundColor: '#1a1a3e' }}
        >
          <p className="text-sm text-gray-400 mb-3">By Category</p>
          <div className="flex flex-col gap-2">
            {Object.entries(stats.categoryStats).map(([cat, s]) => {
              const cp =
                s.answered > 0 ? Math.round((s.correct / s.answered) * 100) : 0
              return (
                <div key={cat} className="flex items-center gap-2">
                  <span className="text-sm flex-1" style={{ color: '#ccc' }}>
                    {cat}
                  </span>
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: '120px',
                      backgroundColor: '#2a2a5e',
                    }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${cp}%`,
                        backgroundColor:
                          cp >= 80
                            ? '#4caf50'
                            : cp >= 50
                              ? '#8bc34a'
                              : '#ff9800',
                      }}
                    />
                  </div>
                  <span className="text-xs w-12 text-right" style={{ color: '#888' }}>
                    {cp}% ({s.correct}/{s.answered})
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-6">
          <button
            onClick={() => setMode('menu')}
            className="w-full py-3 rounded-xl text-base font-medium transition-colors"
            style={{
              backgroundColor: '#4caf50',
              color: '#0f0f23',
            }}
          >
            Back to Menu
          </button>
          <button
            onClick={() => {
              if (confirm('Clear all stats and wrong answers?')) {
                localStorage.removeItem('boki3-stats')
                localStorage.removeItem('boki3-quiz-wrong')
                setStats({ totalAnswered: 0, totalCorrect: 0, categoryStats: {} })
                setExamScore({ correct: 0, total: 0 })
              }
            }}
            className="w-full py-3 rounded-xl text-base font-medium transition-colors"
            style={{
              backgroundColor: '#1a1a3e',
              color: '#e57373',
              border: '1px solid #2a2a5e',
            }}
          >
            Clear Stats
          </button>
        </div>
      </div>
    )
  }

  // Quiz modes: drill, exam, review
  if (!q) return null

  return (
    <div className="min-h-screen p-4 max-w-lg mx-auto flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setMode('menu')}
          className="px-3 py-1.5 rounded-lg text-sm"
          style={{ backgroundColor: '#1a1a3e', color: '#8bc34a', border: '1px solid #2a2a5e' }}
        >
          Back
        </button>
        <span className="text-sm" style={{ color: '#888' }}>
          {idx + 1} / {pool.length}
        </span>
        <span
          className="px-2 py-0.5 rounded text-xs"
          style={{ backgroundColor: '#2a2a5e', color: '#8bc34a' }}
        >
          {q.category}
        </span>
      </div>

      {mode === 'exam' && examScore.total > 0 && (
        <div className="text-right text-sm mb-2" style={{ color: '#4caf50' }}>
          Score: {examScore.correct}/{idx + (selected !== null ? 1 : 0)}
        </div>
      )}

      {/* Progress bar */}
      <div className="h-1 rounded-full mb-4" style={{ backgroundColor: '#2a2a5e' }}>
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${((idx + (selected !== null ? 1 : 0)) / pool.length) * 100}%`,
            backgroundColor: '#4caf50',
          }}
        />
      </div>

      {/* Question */}
      <div className="rounded-xl p-5 mb-4" style={{ backgroundColor: '#1a1a3e' }}>
        <p className="text-base leading-relaxed" style={{ color: '#e0e0e0' }}>
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-2 mb-4">
        {q.options.map((opt, oi) => {
          let bg = '#1a1a3e'
          let border = '#2a2a5e'
          let color = '#ccc'
          if (selected !== null) {
            if (opt.correct) {
              bg = '#1b5e20'
              border = '#4caf50'
              color = '#4caf50'
            } else if (oi === selected) {
              bg = '#4a1a1a'
              border = '#e57373'
              color = '#e57373'
            } else {
              bg = '#0f0f23'
              border = '#1a1a3e'
              color = '#555'
            }
          }
          return (
            <button
              key={oi}
              onClick={() => handleAnswer(oi)}
              disabled={selected !== null}
              className="w-full text-left px-4 py-3 rounded-xl text-sm transition-colors disabled:cursor-default"
              style={{
                backgroundColor: bg,
                border: `1px solid ${border}`,
                color,
              }}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + oi)}.</span>
              {opt.text}
            </button>
          )
        })}
      </div>

      {/* Explanation */}
      {selected !== null && (
        <div
          className="rounded-xl p-4 mb-4"
          style={{
            backgroundColor: '#0d2818',
            border: '1px solid #2e7d32',
          }}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#a5d6a7' }}>
            {q.explanation}
          </p>
        </div>
      )}

      {/* Next button */}
      {selected !== null && (
        <div className="mt-auto pb-6">
          <button
            onClick={nextQuestion}
            className="w-full py-3 rounded-xl text-base font-bold transition-colors"
            style={{
              backgroundColor: '#4caf50',
              color: '#0f0f23',
            }}
          >
            {mode === 'exam' && idx >= pool.length - 1
              ? 'See Results'
              : 'Next'}
          </button>
        </div>
      )}
    </div>
  )
}
