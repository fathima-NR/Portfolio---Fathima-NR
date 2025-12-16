import './App.css'

function App() {
  const scrollToWorks = () => {
    document.getElementById('company-section').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Home Section */}
      <section id="home-section" className="home-section">
        <div className="home-content">
          <h1>Fathima NR</h1>
          <p>Welcome to my portfolio</p>
          <button onClick={scrollToWorks} className="view-works-btn">
            View My Works
          </button>
        </div>
      </section>

      {/* Company Website Section */}
      <section id="company-section" className="company-section">
        <div className="company-content">
          <h2>My Works</h2>
          <p>Here are some of the projects and companies I've worked with:</p>
          {/* Add your company/project content here */}
        </div>
      </section>
    </>
  )
}

export default App
