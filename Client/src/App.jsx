import { useState, useEffect } from 'react'
import './App.css'

const BASE_URL = 'http://localhost:5000'

function App() {
  const [events, setEvents] = useState([])
  const [title, setTitle] = useState('')


  const fetchEvents = async () => {
    try {
      const response = await fetch(`${BASE_URL}/events`)

      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`)
      }

      const data = await response.json()
      console.log('Fetched events:', data)
      setEvents(data)

    } catch (error) {
      console.error('Error fetching events:', error)
    }
  }


  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${BASE_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      })

      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.status}`)
      }

      const newEvent = await response.json()
      console.log('Added event:', newEvent)

      setEvents(prev => [...prev, newEvent])
      setTitle('') 

    } catch (error) {
      console.error('Error adding event:', error)
    }
  }

  
  useEffect(() => {
    fetchEvents()
  }, [])

  return (
    <> 
    <div className='div'>
      <div>Welcome to My Events APP</div>

      <form onSubmit={handleSubmit} className='form'>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter event title"
        />
        <button className='btn' type="submit">Add Event</button>
      </form>

      <ul>
        {events.map(event => (
          <li key={event.id}>{event.id}: {event.title}</li>
        ))}
      </ul>
      </div>
    </>
  )
}

export default App