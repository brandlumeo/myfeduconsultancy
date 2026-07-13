import { useState, useRef, useEffect } from 'react'
import { FaWhatsapp, FaTimes, FaPaperPlane, FaRobot } from 'react-icons/fa'
import { siteInfo, chatbotOptions, chatbotReplies } from '../data/siteData'

const WELCOME =
  'Hi! 👋 I am the Make Your Future assistant. Ask about courses, admissions, visa, or offices — or pick a quick option below.'

function getBotReply(text) {
  const lower = text.toLowerCase().trim()
  for (const item of chatbotReplies) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.response
    }
  }
  return "Thanks for your message! For personalized admission guidance, please continue on WhatsApp — our counselors will reply quickly. Or try asking about courses, fees, visa, or office locations."
}

export default function WhatsAppBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState([{ type: 'bot', text: WELCOME }])
  const [showOptions, setShowOptions] = useState(true)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setShowHint(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, showOptions])

  useEffect(() => {
    if (isOpen) {
      setShowHint(false)
      setTimeout(() => inputRef.current?.focus(), 200)
    }
  }, [isOpen])

  const addBotReply = (text) => {
    setIsTyping(true)
    setTimeout(() => {
      setMessages((prev) => [...prev, { type: 'bot', text }])
      setIsTyping(false)
    }, 600)
  }

  const handleOptionClick = (option) => {
    setMessages((prev) => [...prev, { type: 'user', text: option.label }])
    setShowOptions(false)
    addBotReply(option.response)
  }

  const handleSend = (e) => {
    e?.preventDefault()
    const text = input.trim()
    if (!text || isTyping) return

    setMessages((prev) => [...prev, { type: 'user', text }])
    setInput('')
    setShowOptions(false)
    addBotReply(getBotReply(text))
  }

  const handleConnectWhatsApp = () => {
    const lastUserMsg = [...messages].reverse().find((m) => m.type === 'user')
    const context = lastUserMsg
      ? `Hi, I need help with: ${lastUserMsg.text}`
      : 'Hi, I need admission guidance from Make Your Future.'
    window.open(`${siteInfo.whatsapp.url}&text=${encodeURIComponent(context)}`, '_blank')
  }

  const handleReset = () => {
    setMessages([{ type: 'bot', text: WELCOME }])
    setShowOptions(true)
    setInput('')
  }

  const openChat = () => {
    setIsOpen(true)
    setShowHint(false)
  }

  return (
    <>
      {showHint && !isOpen && (
        <div className="fixed bottom-24 right-4 z-50 max-w-[260px] animate-fade-in-up sm:right-6">
          <div className="relative rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
            <button
              type="button"
              onClick={() => setShowHint(false)}
              className="absolute right-2 top-2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Dismiss"
            >
              <FaTimes className="text-xs" />
            </button>
            <p className="pr-4 text-sm font-semibold text-brand-900">Need admission help?</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Chat with our assistant — courses, visa, offices & more.
            </p>
            <button
              type="button"
              onClick={openChat}
              className="mt-3 w-full rounded-xl bg-green-500 py-2 text-xs font-bold text-white hover:bg-green-600"
            >
              Start Chat
            </button>
          </div>
        </div>
      )}

      {isOpen && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[min(520px,70vh)] w-[370px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in-up sm:right-6">
          <div className="flex items-center justify-between bg-gradient-to-r from-green-600 to-green-500 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                <FaRobot className="text-xl" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-green-600 bg-green-300" />
              </div>
              <div>
                <p className="font-semibold">MYF Chat Assistant</p>
                <p className="text-xs text-green-100">Online · Replies instantly</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 transition hover:bg-white/10"
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#eef5f0] p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.type === 'user'
                      ? 'rounded-br-md bg-brand-600 text-white'
                      : 'rounded-bl-md bg-white text-slate-700 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="mb-3 flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            {showOptions && !isTyping && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">Quick options</p>
                {chatbotOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleOptionClick(option)}
                    className="block w-full rounded-xl border border-green-200 bg-white px-4 py-2.5 text-left text-sm font-medium text-brand-700 transition hover:border-green-400 hover:bg-green-50"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            {!showOptions && !isTyping && (
              <div className="mt-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConnectWhatsApp}
                  className="inline-flex items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-600"
                >
                  <FaWhatsapp /> Continue on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  Ask another question
                </button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="border-t border-slate-100 bg-white p-3">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white transition hover:bg-green-600 disabled:opacity-40"
                aria-label="Send message"
              >
                <FaPaperPlane className="text-sm" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleConnectWhatsApp}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
            >
              <FaWhatsapp /> Chat with live counselor
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        className={`fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-105 hover:bg-green-600 sm:right-6 ${
          !isOpen ? 'whatsapp-pulse' : ''
        }`}
        aria-label="Open chat assistant"
      >
        {isOpen ? <FaTimes className="text-2xl" /> : <FaWhatsapp className="text-3xl" />}
      </button>
    </>
  )
}
