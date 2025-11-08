import { useContext, useState } from 'react'
import { Button } from 'react-bootstrap'
import { ThemeContext } from '../../context/ThemeContext'

const ThemeTogglerButton = () => {
  const { theme, themeToggle } = useContext(ThemeContext)

  const button = theme == 'light'
    ? <Button variant="outline-secondary" onClick={themeToggle}><i className="bi bi-moon-stars"></i></Button>
    : <Button variant="outline-secondary" onClick={themeToggle} ><i className="bi bi-sun"></i></Button>;

  return (
    <>
      {button}
    </>
  )
}

export default ThemeTogglerButton