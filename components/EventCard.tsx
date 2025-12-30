import React from 'react'
import Link from 'next/link'
interface Props {
    title: string,
    //image: string
    
}
const EventCard = ({ title}: Props) => {
  return (
      <Link href={'/events'} id="event-card">
          {/* <Image src={imgage} alt={title} /> */}
          <p>{title}</p>

      </Link>
    
  )
}

export default EventCard