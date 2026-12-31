import React from 'react'
import IconLogo from './IconLogo.jpg'


const About = () => {
    return (
        <div className='p-5 '>
            <h1 className='text-5xl m-5'>Hi, I am <span className='font-semibold italic'>ANURAG SARKAR</span></h1>
            <p className='text-2xl p-3 m-3'>Wellcome, let's Know each other</p>
            <div className='flex justify-between pl-3 pr-5 m-4 text-blue-500 text-lg'>
                <a href="https://github.com/anuragsarkar072-debug" target="_blank" rel='noopener noreferrer'>GitHub </a>
                <br />
                <a href="https://www.linkedin.com/in/anurag-sarkar-884609377/" target="_blank" rel='noopener noreferrer'>Linkedin</a>
                <br />
                <a href="https://leetcode.com/u/ANURAG_SARKAR_2005/" target="_blank" rel='noopener noreferrer'>LeetCode</a>
            </div>

            <br /> {/*flex justify-between gap-5 p-3 not-sm:flex-col not-md:flex-col*/}

            <div className='
                flex flex-col lg:flex-row
                justify-between items-center
                gap-8 p-3
                w-full'>

                <div className='max-w-190'>
                    <p className='font-light text-lg p-5 '>
                        I'm currently pursuing my Bachelor of Technology (B.Tech) in Computer Science and Engineering,
                        where I'm building a strong foundation in computer science, programming, and problem-solving.
                        Alongside my academics, I'm learning full-stack web development, exploring new technologies,
                        and working on practical projects to improve my skills.
                        My goal is to become a well-rounded Software Engineer who can understand, design,
                        and build complete software solutions, from frontend interfaces to backend systems.
                    </p>

                    <div className='flex items-center flex-col p-5 m-5 gap-1 border-2 rounded-2xl'>
                        <p className='text-sm font-bold border-1 rounded-2xl pl-1 pr-1 pb-0.5 mb-2'>CURRENTLY PERSUING</p>
                        <p className='text-2xl font-semibold pb-3 underline not-sm:text-xl'>Bachelorl of Techenology (B.Tech)</p>
                        <p className='p-1 text-lg font-mono'>Computer Science and Techenology</p>
                        <p className='p-1 text-sm text-blue-500 not-sm:text-center'>Indian Institute Of Information Techenology, Agartala  (2025 - 2029)</p>
                        <p className='pu-1 font-extralight not-sm:text-lg'>Currently a 2nd Year student</p>
                    </div>

                    <div className='flex text-center p-5 m-7 gap-5 '>
                        <p className='border-2 rounded-2xl p-3 min-w-45 text-lg flex items-center'>Compleated my higher secondary (Class XII) education from Burdwan Municipal High School,
                            in the year - 2024
                        </p>
                        <p className='border-2 rounded-2xl p-3 min-w-45 text-lg flex items-center'>Completed my secondary (Class X) education from Burdwan Municapal High School,
                            in the year - 2022
                        </p>
                    </div>
                </div>

                <div className="
                w-full lg:w-[35%]
                flex justify-center items-center
                shrink-0
                ">
                    <img
                        src={IconLogo}
                        alt="Anurag's Profile"
                        className="
                        w-[clamp(150px,25vw,350px)]
                        aspect-[9/16]
                        h-auto
                        object-cover
                        rounded-2xl"
                    />
                </div>
            </div>


            <div className='flex justify-center items-center my-3 text-xl'>
                <button className='border-2 border-blue-500 rounded-4xl px-8 py-3 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold
                hover:after:opacity-100
                hover:after:scale-125
                active:scale-95
                active:after:scale-95
                transition-transform duration-300'>See my Resume | ⏩</button>
            </div>

            <div className='grid lg:grid-cols-2 my-15 mx-10 place-items-center'>
                <div className='min-h-40 max-w-85 flex items-center text-center border-2 rounded-2xl m-5 p-3 not-sm:min-h-45 text-xl'>Currently learning Full Stack Web Development</div>

                <div className='min-h-40 min-w-85 flex justify-center items-center border-2 rounded-2xl m-5 p-3 not-sm:min-h-45 text-xl'>Currently at my 2nd Year of collage</div>

                <div className='min-h-40 max-w-85 flex flex-col justify-evenly items-center border-2 rounded-2xl m-5 p-3 not-sm:min-h-45 '>
                    <div className='grid grid-cols-3 text-xs p-2 '>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2'>JAVA</div>
                        <div className='flex text-center items-center border rounded-4xl m-2 p-2'>SPRING BOOT</div>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2' p-1>JWT</div>
                        <div className='flex text-center items-center border rounded-4xl m-2 p-2'>SPRING DATA JPA</div>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2'>HYBERNATE</div>
                        <div className='flex text-center items-center border rounded-4xl m-2 p-2'>UNIT TESTING</div>
                    </div>
                    <div className='grid grid-cols-4 text-xs p-2 '>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2'>HTML</div>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2'>CSS</div>
                        <div className='flex text-center items-center border rounded-4xl m-2 p-2'>JAVA SCRIPT</div>
                        <div className='flex justify-center items-center border rounded-4xl m-2 p-2'>REACT</div>
                    </div>

                </div>

                <div className='min-h-40 min-w-85 flex justify-center items-center border-2 rounded-2xl m-5 p-3 not-sm:min-h-45 text-xl'>Number of Projects</div>
            </div>

        </div >


    )
}

export default About