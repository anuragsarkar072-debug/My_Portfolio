import React from 'react'

const MyProjects = () => {
    let projects = [
        {
            sno: 1,
            title: "My Portfolio Website",
            desc: "A persolalized webside that trackes my overall profile and growth",
            link: "http://localhost:5173/"
        },
        {
            sno: 2,
            title: "Project Name",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus fuga tempora ex atque iusto corporis fugiat",
            link: "link"
        },
        {
            sno: 3,
            title: "Project Name",
            desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus fuga tempora ex atque iusto corporis fugiat",
            link: "link"
        }
    ]

    return (
        <div className='grid not-lg:grid-cols-1 grid-cols-2 gap-10 mx-20 my-7 place-items-center '>
            {projects.map((project) => (
                <div key={project.sno} className='border rounded-xl p-5 m-5 h-50 max-w-100 flex flex-col '>
                    <h2 className='text-2xl font-bold underline mb-3'>{project.title}</h2>
                    <p className=' text-xl font-light mb-3'>{project.desc}</p>
                    <a href={project.link} className='font-semibold text-blue-500 mt-auto hover:text-lg hover:font-semibold transition-all duration-200'>View Project {"->"}</a>
                </div>
            ))}
        </div>
    )
}

export default MyProjects
