import Home from './Home.jsx'
import Investment from './Investment.jsx'
import Contact from './Contact.jsx'

function App() {
  const path = window.location.pathname

  if (path === '/Home') {
    return <Home />
  }

   else if (path === '/Investment') {
    return <Investment />
  }



   else if (path === '/Contact') {
    return <Contact />
  }

  else {
    return <Home />
  }
}
export default App
