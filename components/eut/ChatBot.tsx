"use client"

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const QUICK_REPLIES = [
  'What packages do you offer?',
  'How do I make a reservation?',
  'What is the price range?',
  'Is any date available?',
  'Where are you located?',
]

// ── Fix mojibake and normalise currency ──────────────────────
function fixEncoding(text: string): string {
  return text
    .replace(/PHP\s*/g, '₱')     // model outputs PHP → show ₱
    .replace(/â±\s*/g, '₱')      // mojibake fallback
    .replace(/â€œ/g, '"')
    .replace(/â€/g, '"')
    .replace(/â€˜/g, '\u2018')
    .replace(/â€™/g, '\u2019')
    .replace(/â€"/g, '\u2014')
    .replace(/â€"/g, '\u2013')
    .replace(/Â·/g, '·')
    .replace(/Â/g, '')
    .replace(/â/g, '-')   // catch-all for stray â from en/em dashes in source data
}

// ── Minimal markdown renderer ─────────────────────────────────
// Handles: **bold**, *italic*, bullet lines (- / * / •), blank lines
function boldify(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+?)\*/g,  '<em>$1</em>')
}

function RenderMessage({ content }: { content: string }) {
  const cleaned = fixEncoding(content)
  const lines   = cleaned.split('\n')

  return (
    <div className="space-y-1 text-sm leading-relaxed">
      {lines.map((raw, i) => {
        const line = raw.trim()

        // blank line → small spacer
        if (!line) return <div key={i} className="h-1" />

        // bullet: starts with - , * (not **), or •
        const bulletMatch = line.match(/^(?:[-•]|\*(?!\*))\s+(.+)/)
        if (bulletMatch) {
          return (
            <div key={i} className="flex gap-2 items-start">
              <span className="text-[#D32F2F] font-black leading-relaxed mt-0 select-none">•</span>
              <span dangerouslySetInnerHTML={{ __html: boldify(bulletMatch[1]) }} />
            </div>
          )
        }

        // indented sub-bullet (4 spaces or tab + * / -)
        const subBulletMatch = raw.match(/^(?:    |\t)(?:[-*•])\s+(.+)/)
        if (subBulletMatch) {
          return (
            <div key={i} className="flex gap-2 items-start pl-4">
              <span className="text-black/40 font-black leading-relaxed select-none">◦</span>
              <span dangerouslySetInnerHTML={{ __html: boldify(subBulletMatch[1]) }} />
            </div>
          )
        }

        // normal paragraph
        return (
          <p key={i} dangerouslySetInnerHTML={{ __html: boldify(line) }} />
        )
      })}
    </div>
  )
}

// ── Typing indicator ──────────────────────────────────────────
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full bg-[#D32F2F]"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

// ── Bot avatar ────────────────────────────────────────────────
function BotAvatar({ size = 6 }: { size?: number }) {
  return (
    <div
      className={`w-${size} h-${size} rounded-full bg-[#D32F2F] flex items-center justify-center flex-shrink-0`}
    >
      <svg
        className={`w-${size - 2} h-${size - 2} text-white`}
        viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function ChatBot() {
  const [open,     setOpen]     = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hey there! 👋 I'm **CaterBot**, your EUT CaterEase assistant.\nAsk me anything about our packages, menu, pricing, or how to book an event!",
    },
  ])
  const [input,   setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [unread,  setUnread]  = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef  = useRef<HTMLTextAreaElement>(null)

  // Scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // Focus input + clear unread on open
  useEffect(() => {
    if (open) {
      setUnread(0)
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [open])

  const send = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const userMsg: Message = { role: 'user', content: trimmed }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res  = await fetch('/api/chat', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ messages: [...messages, userMsg] }),
      })
      const data = await res.json() as { reply?: string; error?: string }
      const reply = data.reply ?? "Sorry, I couldn't get a response. Please try again."
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
      if (!open) setUnread(n => n + 1)
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Network error — please check your connection and try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }, [loading, messages, open])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  // Auto-grow textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`
  }

  return (
    <>
      {/* ── CHAT PANEL ───────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed bottom-24 right-4 sm:right-6 z-[200] w-[calc(100vw-2rem)] max-w-sm flex flex-col bg-[#F7F3E9] border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            style={{ maxHeight: 'min(580px, 82dvh)' }}
          >

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-black flex-shrink-0">
              <div className="flex items-center gap-3">
                <BotAvatar size={8} />
                <div>
                  <p className="text-white font-black text-xs tracking-widest uppercase leading-none">CaterBot</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
                    <span className="text-white/50 text-[10px] font-medium">Online · EUT CaterEase</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/50 hover:text-white transition-colors p-1 rounded"
                aria-label="Close chat"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar min-h-0">
              {messages.map((msg, i) => (
                <div key={i} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>

                  {msg.role === 'assistant' && <BotAvatar size={6} />}

                  <div
                    className={`max-w-[80%] px-3 py-2.5 border-2 border-black text-sm ${
                      msg.role === 'user'
                        ? 'bg-black text-white shadow-[3px_3px_0px_0px_rgba(211,47,47,1)]'
                        : 'bg-white text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                  >
                    <RenderMessage content={msg.content} />
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex items-end gap-2">
                  <BotAvatar size={6} />
                  <div className="bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    <TypingDots />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Quick-reply chips — only on first open */}
            {messages.length === 1 && !loading && (
              <div className="px-4 pb-3 flex flex-wrap gap-1.5 flex-shrink-0 border-t border-black/10 pt-3">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => send(qr)}
                    className="text-[10px] font-black tracking-wide uppercase px-2.5 py-1.5 border-2 border-black bg-white hover:bg-black hover:text-white transition-all duration-150 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* Input bar */}
            <div className="border-t-2 border-black p-3 flex gap-2 items-end flex-shrink-0 bg-white">
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything…"
                rows={1}
                disabled={loading}
                className="flex-1 resize-none bg-transparent text-sm font-medium text-black placeholder:text-black/35 focus:outline-none leading-relaxed py-0.5 overflow-hidden disabled:opacity-50"
                style={{ scrollbarWidth: 'none', maxHeight: '96px' }}
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || loading}
                className="flex-shrink-0 w-9 h-9 bg-[#D32F2F] text-white border-2 border-black flex items-center justify-center hover:bg-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                aria-label="Send"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FLOATING BUBBLE ──────────────────────────────────── */}
      <motion.button
        onClick={() => setOpen(v => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-6 right-4 sm:right-6 z-[200] w-14 h-14 bg-[#D32F2F] text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-black transition-colors"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.svg
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{    rotate:  90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-6 h-6" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ rotate:  90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{    rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="w-6 h-6" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Unread badge */}
        <AnimatePresence>
          {unread > 0 && !open && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{    scale: 0 }}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#FFD54F] border-2 border-black text-black text-[9px] font-black flex items-center justify-center"
            >
              {unread}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  )
}
