'use client'
import { useState } from 'react'
import { FiSend, FiPaperclip } from 'react-icons/fi'

interface ChatInputProps {
  onSend: (text: string) => Promise<void>
  onFileUpload: (file: File) => Promise<void>
  disabled: boolean
}

export default function ChatInput({ onSend, onFileUpload, disabled }: ChatInputProps) {
  const [input, setInput] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || disabled) return
    await onSend(input.trim())
    setInput('')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileUpload(file)
      e.target.value = '' 
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white border-t">
      <div className="flex gap-3 max-w-4xl mx-auto items-center">
        <label className="cursor-pointer flex-shrink-0">
          <FiPaperclip className="w-6 h-6 text-gray-500 hover:text-primary transition" />
          <input
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={handleFileChange}
            disabled={disabled}
          />
        </label>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about career, CV, freelancing, roadmap..."
          className="flex-1 px-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          disabled={disabled}
        />

        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="px-6 py-3 bg-primary text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition"
        >
          <FiSend size={18} />
          <span className="hidden sm:inline">Send</span>
        </button>
      </div>
    </form>
  )
}