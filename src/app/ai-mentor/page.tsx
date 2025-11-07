'use client'
import { useState, useRef, useEffect } from 'react'
import ChatBubble from '../components/ChatBubble'
import ChatInput from '../components/ChatInput'
import LoadingDots from '../components/LoadingDots'
import CareerSection from '../components/CareerSection'

interface Message {
  text: string
  isUser: boolean
}

export default function AIMentor() {
  const [messages, setMessages] = useState<Message[]>([
    { text: `Hello! I'm your **AI Career Mentor**  
    I can help you:  
    - Choose the right career  
    - Build a 90-day skill roadmap  
    - Rewrite your CV  
    - Prepare for interviews  
    - Start freelancing  
    Just type your question or upload your CV!`, isUser: false }
  ])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

const sendMessage = async (text: string) => {
  setMessages(prev => [...prev, { text, isUser: true }])
  setLoading(true)

  try {
    const res = await fetch('/careerapi/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    })

    if (!res.ok) throw new Error('Failed')

    const data = await res.json()
    const reply = data.reply
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')

    setMessages(prev => [...prev, { text: reply, isUser: false }])
  } catch (err) {
    setMessages(prev => [...prev, { text: "Sorry, I'm having connection issues. Try again!", isUser: false }])
  } finally {
    setLoading(false)
  }
}

const handleFileUpload = async (file: File) => {
  setMessages(prev => [...prev, { text: `Uploading your CV: ${file.name}...`, isUser: true }])
  setLoading(true)

  const formData = new FormData()
  formData.append('file', file)

  try {
    const res = await fetch('/careerapi/upload-cv', {
      method: 'POST',
      body: formData
    })

    if (!res.ok) throw new Error('Upload failed')

    const data = await res.json()
    const analysis = data.analysis
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

    setMessages(prev => [...prev, { text: analysis, isUser: false }])
  } catch (err) {
    setMessages(prev => [...prev, { text: "Could not analyze CV. Please try again or paste text.", isUser: false }])
  } finally {
    setLoading(false)
  }
}

  return (
    <>
      <CareerSection />
      
      <div className="max-w-4xl mx-auto px-4 pb-32">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mt-10">
          <div className="h-96 sm:h-screen max-h-screen overflow-y-auto p-6">
            {messages.map((msg, i) => (
              <ChatBubble key={i} isUser={msg.isUser}>
                {msg.text}
              </ChatBubble>
            ))}
            {loading && (
              <ChatBubble><LoadingDots /></ChatBubble>
            )}
            <div ref={messagesEndRef} />
          </div>

          <ChatInput 
            onSend={sendMessage} 
            onFileUpload={handleFileUpload}
            disabled={loading} 
          />
        </div>
      </div>
    </>
  )
}