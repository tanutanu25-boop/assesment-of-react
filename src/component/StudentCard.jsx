import React from 'react'

const StudentCard = ({StudentName,Course,RollNumber}) => {
  return (
    <div className='main'>
        <h2>{StudentName}</h2>
        <p>Course:{Course}</p>
        <p>Roll no:{RollNumber}</p>
    </div>
  )
}

export default StudentCard
