import React from 'react'
import AddMarks from './AddMarks'
import MarksList from './MarksList'
import MarksProvider from './MarksContext'

export default function App() {
  return (
    <MarksProvider>
      <div className='App-container'>
        <h1>Welcome To KL University Marks Portal</h1>
        <AddMarks />
        <MarksList />
      </div>
    </MarksProvider>
  )
}