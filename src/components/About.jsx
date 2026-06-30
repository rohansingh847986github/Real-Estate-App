import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "framer-motion"

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 200 }} transition={{ duration: 1.5 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className=' container flex flex-col items-center  justify-center mx-auto py-14 md:px-20 lg:px-32 w-full  overflow-hidden' id='About'>
            <h1 className=' text-4xl sm:text-5xl md:text-6xl font-semibold text-center mb-2'>About <span className=' underline underline-offset-4 decoration-1  under font-light'>Our Brand</span></h1>
            <p className=' text-gray-500  mxa-w-80 text-center mb-8'>Passionate About properties, Dedicated To Your Vision</p>
            <div className=' flex flex-col md:flex-row md:gap-20 items-center md:items-start'>
                <img className=' w-full sm:w-1/2 max-w-lg' src={assets.brand_img} alt="" />
                <div className=' flex flex-col items-center md:items-start mt-10 text-gray-600'>
                    <div className=' grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                        <div>
                            <p className=' text-4xl font-medium text-gray-800'>10+</p>
                            <p>Years of Experience</p>
                        </div>

                        <div>
                            <p className=' text-4xl font-medium text-gray-800'>12+</p>
                            <p>Projects Completed</p>
                        </div>

                        <div>
                            <p className=' text-4xl font-medium text-gray-800'>20+</p>
                            <p>Mn. Sq. Ft. Delivered</p>
                        </div>

                        <div>
                            <p className=' text-4xl font-medium text-gray-800'>25+</p>
                            <p>Ongoing Projects</p>
                        </div>
                    </div>
                    <p className=' my-10 max-w-lg'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit sint animi nobis molestias ipsam? Odit dolore exercitationem, debitis animi dolores beatae natus modi consequuntur.</p>
                    <button className=' bg-blue-600 text-white px-8 py-2 rounded'>Learn More</button>
                </div>
            </div>
        </motion.div>
    )
}

export default About
