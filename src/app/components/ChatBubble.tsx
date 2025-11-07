import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  isUser?: boolean
}

export default function ChatBubble({ children, isUser }: Props) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-2xl px-6 py-4 rounded-3xl shadow-md ${
        isUser 
          ? 'bg-primary text-white' 
          : 'bg-white border border-gray-200 text-gray-800'
      }`}>
        <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: children as string }} />
      </div>
    </div>
  )
}