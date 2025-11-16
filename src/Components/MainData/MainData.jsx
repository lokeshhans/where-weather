import React from 'react'
import Toprow from './Toprow'
import Bottomrow from './Bottomrow'
import DayList from './DayList'
import Highlight from './Highlight'

const MainData = () => {
  return (
    <div className='basis-3/4 flex flex-col justify-between px-2 ' style={{background:'rgba(246, 246, 248, 0.95)'}}>
      <Toprow />
      <DayList />
      <Highlight />
      <Bottomrow />
    </div>
  )
}

export default MainData