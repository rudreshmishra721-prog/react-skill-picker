import React, { useState } from 'react'
import './SkillSelector.css'

function SkillSelector() {
  const [searchText, setSearchText] = useState('')
  const [availableSkills, setAvailableSkills] = useState([
    
    "React.js", 
    "javaScript",
    "CSS",
    "Node.js",
    "MongoDB"
  ])
  const [mySkills, setMySkills] = useState([])
  const filteredSkills = availableSkills.filter((item) => {
  return item.toLowerCase().includes(searchText.toLowerCase())
})
  return (
    <>
    <div className='container'>
      <div className="skill-card">
        <h1 className='heading'>Select Your Skill</h1>
      <input  placeholder='Search skills...'
      type="text"
      value={searchText}
      onChange={(e) => {
        setSearchText(e.target.value)
      }}
      />
      <div className='available-skills-section'>
        <h3 className='section-title'>Available Skills</h3>
       <div className="available-skills">
         {searchText !== "" &&
        
          filteredSkills.map((item, index) => (
            <div className="skill-chip" key={index} onClick={() => {
              setMySkills((prev) => [...prev, item])
              setAvailableSkills((prevSkills) => {
                return prevSkills.filter((skill) => skill !== item)
              })
              setSearchText('')
            }}>{item}</div>
          ))
        }
       </div>
      </div>
      <div className='my-skills-section'>
    <h3 className='section-title'>My Skills</h3>

    <div className='my-skills'>
        {mySkills.map((item, index) => (
            <div className="my-skill-chip" key={index}>
                {item}
            </div>
        ))}
    </div>
  </div>
      </div>
    </div>
    </>
    
  )
}
export default SkillSelector  
