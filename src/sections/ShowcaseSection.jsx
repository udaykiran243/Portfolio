import React, { useRef } from 'react';
import { gsap } from 'gsap/gsap-core';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

    
    
    useGSAP(()=>{
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];
        projects.forEach((card, index)=>{
            gsap.fromTo(
                card,
                {
                    y: 50, opacity: 0
                },
                {
                    y: 0, opacity: 1, duration: 1, delay: 0.3 * (index + 1), 
                    scrollTrigger:{
                        trigger: card, start: 'top bottom-=100',
                    }
                }
            )
        })
        gsap.fromTo(
            sectionRef.current, 
            { opacity: 0 },
            { opacity: 1 , duration: 1.5} 
        )
    },[])
   
  return (
    <section id='work'  ref={sectionRef} className='app-showcase'>
        <div className='w-full'>
            <div className='showcaselayout'>
                {/* LEFT */}
                <div className='first-project-wrapper' ref={project1Ref}>
                    <div className='image-wrapper'>
                        <img src="/images/project1.jpg" alt="Ryde" />
                    </div>
                    <div className='text-content'>
                        <a href="https://github.com/udaykiran243/Detection-of-Thyroid-Nodoule-in-Ultrasound-Imaging-With-Improved-YOLOv5-Neural-Network"><h2>Detection of Thyroid Nodoules in Ultrasound Imaging With Improved YOLOv5 Neural Network</h2></a>
                        <p className='text-white-50 md:text-xl'>A deep learning-based diagnostic tool using an improved YOLOv5 model for accurate and real-time detection of thyroid nodules in ultrasound images.</p>
                    </div>
                </div>
                {/* RIGHT */}
                <div className='project-list-wrapper overflow-hidden'>
                    <div className='project' ref={project2Ref}>
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="/images/project2.jpg" className='project' alt="Library Management" />
                        </div>
                        <a href="https://github.com/udaykiran243/Heart-disease-Prediction"><h2>Heart Disease Prediction</h2></a>
                    </div>
                    <div className='project' ref={project3Ref}>
                        <div className='image-wrapper bg-[#ffe7db]'>
                            <img src="/images/project3.png" alt="YC Directory" />
                        </div>
                        <a href="https://github.com/udaykiran243/Zoro"><h2>Online Shopping Website</h2></a>
                    </div>
                </div>

            </div>
        </div>
    </section>
  )
}

export default ShowcaseSection