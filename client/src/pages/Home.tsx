import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Welcome to AI Chat</h1>
      <p>Try the chat built with React, Tailwind, Node.js and OpenAI.</p>
      <Link to="/chat" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">Start Chatting</Link>
    </div>
  )
}