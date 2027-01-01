import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'

const links = ['Projects', 'Experience', 'Skills', 'Education']

export default function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const nav = useRef(null)
  const menu = useRef(null)

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    setDark(!dark)
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The theme still works if the browser blocks storage.
    }
  }

  useEffect(() => {
    if (!open) return
    nav.current.querySelector('a').focus()

    function closeOutside(event) {
      if (!nav.current.contains(event.target) && !menu.current.contains(event.target)) {
        setOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      }
    }

    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.resume-section'))
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })

    function updateSection() {
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 125)
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      if (bottom && window.scrollY > 0) {
        const linked = sections.find(section => '#' + section.id === window.location.hash)
        setActive(linked && linked.getBoundingClientRect().top >= 60 ? linked.id : sections.at(-1).id)
      } else {
        setActive(current?.id ?? '')
      }
    }

    updateSection()
    window.addEventListener('scroll', updateSection)
    window.addEventListener('resize', updateSection)
    window.addEventListener('hashchange', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
      window.removeEventListener('hashchange', updateSection)
    }
  }, [])

  return (
    <header>
      <div className="wrap bar">
        <a href="#home" className="brand" aria-label="JP home">JP<span>.</span></a>
        <nav ref={nav} id="navigation" className={open ? 'expanded' : ''} aria-label="Main">
          {links.map(label => {
            const id = label.toLowerCase()
            return (
              <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                 onClick={() => setOpen(false)}>
                {label}
              </a>
            )
          })}
        </nav>
        <button className="theme" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
          {dark ? <FiSun /> : <FiMoon />}
        </button>
        <button ref={menu} className="menu" aria-label="Menu" aria-controls="navigation"
                aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
