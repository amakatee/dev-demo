import React from 'react'
import ExploreBtn from '@/components/ExploreBtn'
import EventCard from '@/components/EventCard'
const events = [
  {title: 'Event 1'},
  {title: ' Event 2'},
  {title: 'Event 3'},
  {title: ' Event 4'},
  {title: ' Event 5'},

]

const page = () => {
  return (
    <section>
      <h1 className='text-center'>order goods</h1>
      <p className='text-center mt-5'>fast shipping</p>

      <ExploreBtn />

      <div className='mt-20 space-y-7'>
        <h3>Featured Events</h3>
        <ul className='events'>
          {events.map((event) => (
            <li key={event.title}> <EventCard {...event}/> {event.title}</li>
           
          ))}
        </ul>
      </div>
    </section>
  )
}

export default page