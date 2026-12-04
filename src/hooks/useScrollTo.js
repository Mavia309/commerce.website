import { useLocation, useNavigate } from 'react-router-dom'

// Scrolls to a section on the home page, navigating there first if needed.
export default function useScrollTo() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (id) => {
    const go = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (pathname !== '/') {
      navigate('/')
      setTimeout(go, 200)
    } else {
      go()
    }
  }
}
