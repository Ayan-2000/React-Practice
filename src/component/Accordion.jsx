import React, { useState } from 'react'

const Accordion = () => {
    const faqs = [
        { question: "What is React?", answer: "React is a JavaScript library for building UI." },
        { question: "What is useState?", answer: "useState is a hook to manage state in React." },
        { question: "What is useEffect?", answer: "useEffect runs side effects in functional components." },
        { question: "What is a component?", answer: "A component is a reusable piece of UI in React." },
    ]

    const [open, SetOpen] = useState(null)

    const toggle = (i) => {
        SetOpen(open === i ? null : i)
    }

    return (
        <div className='bg-gray-400 rounded-2xl cursor-pointer p-4 items-center w-fit mt-4'>
            {
                faqs.map((Ques, index) => (
                    <div key={index} className='bg-white rounded-2xl cursor-pointer p-4 items-center mb-4  ' >
                        <div onClick={()=>toggle(index)}><span>{open === index ? '▲' : '▼'}</span> {Ques.question}</div>
                        {open === index &&
                            <div>{Ques.answer}</div>
                        }

                    </div>

                ))
            }
        </div>
    )
}

export default Accordion