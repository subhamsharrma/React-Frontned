import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="main-content">
        <section className="hero">
          <h1>Welcome to E-Commerce</h1>
          <p>Discover our latest collections and exclusive deals.</p>
          <button className="cta-button">Shop Now</button>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App