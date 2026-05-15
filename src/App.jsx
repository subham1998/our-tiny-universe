import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import FloatingHearts from './components/FloatingHearts'
import { reasons, openWhen } from './data/messages'

export default function App() {
  const [reason, setReason] = useState(reasons[0])
  const [score, setScore] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const [night, setNight] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if (e.key.toLowerCase() === 'l') {
        setUnlocked(true)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const randomReason = () => {
    const next = reasons[Math.floor(Math.random() * reasons.length)]
    setReason(next)
  }

  return (
    <div className={`min-h-screen transition-all duration-700 ${night ? 'bg-[#1f1b2e] text-white' : ''}`}>
      <FloatingHearts />

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <button
          onClick={() => setNight(!night)}
          className="absolute top-6 right-6 text-3xl"
        >
          🌙
        </button>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="script-font text-6xl md:text-8xl text-pink-500"
        >
          Our Tiny Universe
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-lg max-w-xl"
        >
          A tiny little place made with love, chaos, memories and soft moments.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-8 py-4 rounded-full bg-pink-400 text-white shadow-xl"
        >
          Enter Our Universe ✨
        </motion.button>
      </section>

      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="script-font text-5xl text-center mb-12">Little Things</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Your laugh",
            "Late night talks",
            "Random chaos",
            "Tiny moments",
            "Comfort silence",
            "Us against the world"
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.04, rotate: 1 }}
              className="glass rounded-3xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-semibold">{item}</h3>
              <p className="mt-4 opacity-80">
                Some memories become home forever.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="script-font text-5xl mb-10">Tell Me Something Cute</h2>

        <motion.div
          key={reason}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass max-w-2xl mx-auto rounded-3xl p-10 text-2xl"
        >
          {reason}
        </motion.div>

        <button
          onClick={randomReason}
          className="mt-8 px-6 py-3 rounded-full bg-pink-400 text-white"
        >
          Another One 💖
        </button>
      </section>

      <section className="px-6 py-20">
        <h2 className="script-font text-5xl text-center mb-12">Open When...</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {openWhen.map((item, index) => (
            <details
              key={index}
              className="glass rounded-3xl p-6 cursor-pointer"
            >
              <summary className="font-semibold text-lg">
                💌 {item.title}
              </summary>
              <p className="mt-4 opacity-80">{item.message}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="script-font text-5xl mb-8">Catch Some Hearts ❤️</h2>

        <p className="mb-4">Tap the button 10 times to unlock a surprise.</p>

        <button
          onClick={() => setScore(score + 1)}
          className="text-6xl"
        >
          ❤️
        </button>

        <p className="mt-4 text-xl">Score: {score}</p>

        {score >= 10 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 glass max-w-xl mx-auto p-8 rounded-3xl"
          >
            Achievement unlocked: Keeper of my heart ❤️
          </motion.div>
        )}
      </section>

      {unlocked && (
        <section className="px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass max-w-2xl mx-auto rounded-3xl p-10"
          >
            <h2 className="script-font text-5xl mb-6">Secret Unlocked ✨</h2>
            <p className="text-lg">
              Thank you for existing in my universe.
            </p>
          </motion.div>
        </section>
      )}

      <footer className="py-20 text-center opacity-70">
        Made with ❤️
      </footer>
    </div>
  )
}