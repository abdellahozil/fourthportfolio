import React, { useEffect, useState } from 'react'

const AnimatedTitle = () => {
    const roles = {title:"frontend developer"}
    const [currentText, setCurrentText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)
    const [typingSpeed, setTypingSpeed] = useState(150)

    useEffect(() => {
        const handleTyping = () => {
            const current = roles.title
            if(!isDeleting) {
                if(currentText === current) {
                    setTimeout(() => setIsDeleting(true), 2000);
                    setTypingSpeed(500)
                }else {
                    setCurrentText(current.substring(0, currentText.length + 1))
                    setTypingSpeed(150)
                }
            }else {
                if(currentText === "") {
                    setIsDeleting(false)
                    setTypingSpeed(500)
                }else {
                    setCurrentText(current.substring(0, currentText.length - 1))
                    setTypingSpeed(150)
                }
            }
        }
        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer)
    }, [currentText, isDeleting, roles, typingSpeed])
  return (
    <div className='text-center md:text-left'>
        <h1 className='text-title font-semibold text-2xl md:text-3xl xl:text-4xl tracking-tight'>
            I'm a <span className='text-switcher'>{currentText}</span>
        </h1>
    </div>
  )
}

export default AnimatedTitle