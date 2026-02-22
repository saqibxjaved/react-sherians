import React from 'react'
import { Bookmark } from 'lucide-react'
import '../App.jsx'
const Card = (jobOpenings) => {
  return (
    <div className="card">

        <div className="top">
          <img src= {jobOpenings.Logo} alt="" />
          <button1>SAVE <Bookmark /> </button1>
        </div>

        <div className="center">
          <h3>{jobOpenings.Company}<span>{jobOpenings.date}</span></h3>
          <h2>{jobOpenings.post}</h2>
          <div className="criteria">
            <h5>{jobOpenings.tag1}</h5>
            <h5>{jobOpenings.tag2}</h5>
          </div>
        </div>

        <div className="bottom">
          <div>
            <h3>{jobOpenings.pay}</h3>
            <p>{jobOpenings.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
    </div>
  )
}

export default Card
