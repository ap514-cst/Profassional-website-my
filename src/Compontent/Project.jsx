import React, { useState } from 'react'
import chatt from "./img/chat.avif"
import e from "./img/e.jpg"
import portfolioo from "./img/portfolio.jpg"
const Project =React.forwardRef ((props,ref) => {
    
    
  return (
    <section ref={ref} className='section project'>
        <div >
            <h1 style={{textAlign:"center"}}>My Project</h1>
            <div className="project-container">
                <div className="project-box" >
                    <img src={chatt} alt="" />
                    <span>complete</span>
                    <h3>Chat-App design</h3>
                    <p>Connect instantly with friends using real-time messaging powered by Socket.io and Node.js.</p>
                    <a href="https://chat-app-template.netlify.app/">Live</a>
                </div>
                <div className="project-box" >
                    <img src={portfolioo} alt="" />
                    <span>complete</span>
                    <h3>Porfolio Website</h3>
                    <p>A modern, responsive portfolio that showcases my projects, skills, and creativity.</p>
                    <a href="https://apsammojumder.netlify.app/">Live</a>
                    
                </div>
                <div className="project-box" >
                    <img src={chatt} alt="" />
                    <span>complete</span>
                    <h3>landing</h3>
                    <p>A smooth, animated loading screen built with React and CSS to enhance user experience.</p>
                    <a href="#">Live</a>
                    
                </div>
                <div className="project-box">
                    <img src={e} alt="" />
                    <span>complete</span>
                    <h3>E-commerce Website</h3>
                    <p>A complete online shopping experience built with React, Node.js, and MongoDB.</p>
                    <a href="https://samshoper.netlify.app/">Live</a>
                    
                </div>
                <div className="project-box">
                    <img src={chatt} alt="" />
                    <span className='file-u'>In progress</span>
                    <h3>File Uploader</h3>
                    <p>Upload and manage files securely with a clean and intuitive interface.</p>
                </div>
            </div>
        </div>
    </section>
  )
})

export default Project
