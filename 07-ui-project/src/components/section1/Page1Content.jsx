import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='flex py-10 px-16 items-center justify-between gap-12 h-[90vh]'>
      <LeftContent />
      <RightContent pages={props.pages} />
    </div>
  )
}

export default Page1Content
