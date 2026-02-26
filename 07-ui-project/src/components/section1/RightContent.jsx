import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full w-fit p-8 flex gap-6 '>
      {props.pages.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} intro= {elem.intro} tag= {elem.tag} />
      })}
    </div>
  )
}

export default RightContent