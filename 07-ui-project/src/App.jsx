import React from 'react'
import Section1 from './components/section1/section1'

const App = () => {
  const pages = [
    {
      img: 'https://media.istockphoto.com/id/2000672735/photo/vertical-portrait-of-handsome-hispanic-senior-business-man-with-crossed-arms-smiling-at.jpg?s=612x612&w=0&k=20&c=Ev868kb69-bu4Sict9wxwGLz6a4u_8nzieJHJHmfKz0=',
      intro: '',
      tag: 'Satisfied'
    },
    {
      img: 'https://media.istockphoto.com/id/1398600754/photo/hands-of-asian-businesswoman-using-smartphone-and-mobile-calculator-work-on-a-laptop-computer.jpg?s=612x612&w=0&k=20&c=klTWXKHCRx7NJq9ADhI7zz_d20t_rAzEjU7dSiHAdxo=',
      intro: '',
      tag: 'Underserved'
    },
    {
      img: 'https://media.istockphoto.com/id/2190668339/photo/young-african-american-businesswoman-engaging-in-work-at-a-modern-office-environment.jpg?s=612x612&w=0&k=20&c=5NlxHi32WRNQ8g_dK5st2AdyGiu8vZh5GNOlRpw8Pz4=',
      intro: '',
      tag: 'Underbanked'
    }
  ]
  return (
    <div>
      <Section1 pages={pages} />
    </div>
  )
}

export default App
