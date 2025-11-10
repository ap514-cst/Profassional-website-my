import React from 'react'

const Coureses =React.forwardRef ((props,ref) => {
  return (
    <div ref={ref} className='section coures'>
      <div className='main-eduction'>
                <h1 style={{ textAlign: "center" }}>My <span style={{ color: "#00ffff" }}>Certificate</span></h1>
                <div className="hero-education">
                    <div className="eduction-container">
                        
                        <div className="container">
                            <span>2024</span>
                            <h3>MERN Stack Development Course</h3>
                            <p>Description: Completed a full-stack development course focused on the MERN stack (MongoDB, Express, React, Node.js). Built multiple projects to strengthen my backend and frontend skills.</p>
                        </div>
                        <div className="container">
                            <span>Ongoing</span>
                            <h3>Self Learning & Projects</h3>
                            <p>Description: I constantly explore new tools, frameworks, and best practices to enhance my development skills. Learning through online resources and personal projects helps me grow every day.</p>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
})

export default Coureses
