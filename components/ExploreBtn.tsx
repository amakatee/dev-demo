'use client'
import React from 'react'

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className='mt-7 mx-auto' onClick={() => console.log("click")}>
        <a href="#events">
            ExploreBtn
        </a>
    </button>
  )
}

export default ExploreBtn