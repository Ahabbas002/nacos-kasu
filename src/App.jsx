import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import AboutAssociation from './pages/AboutAssociation'
import ExecutiveCouncil from './pages/ExecutiveCouncil'
import PatronsMatrons from './pages/PatronsMatrons'
import PastPresidents from './pages/PastPresidents'
import Events from './pages/Events'
import Gallery from './pages/Gallery'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import BlogPreview from './components/BlogPreview'
import Error404 from './pages/Error404'

function App() {
  return (
    <>
      <Router>
        <NavBar />
        <Routes>

          <Route path='/' element={
            <>
              <Hero />
              <AboutAssociation/>
              <BlogPreview/>
            </>
          }>
          </Route>

          <Route path='/about/association' element={
            <AboutAssociation />
          }>
          </Route>

          <Route path='/about/executive-council' element={
            <ExecutiveCouncil />
          }>
          </Route>

          <Route path='/about/patrons-matrons' element={
            <PatronsMatrons />
          }>
          </Route>

          <Route path='/about/past-presidents' element={
            <PastPresidents />
          }>
          </Route>

          <Route path='/events' element={
            <Events />
          }>
          </Route>

           <Route path='/gallery' element={
            <Gallery />
          }>
          </Route>

          <Route path='/blog' element={
            <Blog />
          }>
          </Route>

          <Route path='/contact' element={
            <Contact />
          }>
          </Route>

          <Route path='*' element={
            <Error404/>
          }>
          </Route>
        
        </Routes>

        <Footer />
      </Router>
    </>
  )
}

export default App