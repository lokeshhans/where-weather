import React from 'react'
import Day from './Day'

const DayList = () => {
  return (
    <div className='flex gap-1 items-center justify-between '>
      <Day day="sunday" />
      <Day day="monday"/>
      <Day day="tuesday"/>
      <Day day="wednesday"/>
      <Day day="thrusday"/>
      <Day day="friday"/>
      <Day day="saturday"/>
    </div>
  )
}

export default DayList