import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


const students = [
  {id: 1, name: "Sam", major: "Computer Science", year: "Sophomore", sharedArtist: "Taylor Swift"},
  {id: 2, name: "Jules", major: "Art History", year: "Senior", sharedArtist: "Beyoncé"},
  {id: 3, name: "Alex", major: "Biology", year: "Junior", sharedArtist: "Ed Sheeran"},
  {id: 4, name: "Taylor", major: "Psychology", year: "Freshman", sharedArtist: "Adele"},
  {id: 5, name: "Jordan", major: "Business", year: "Senior", sharedArtist: "Drake"},
  {id: 6, name: "Morgan", major: "Engineering", year: "Sophomore", sharedArtist: "Kendrick Lamar"}
];


function NavBar(){
  return (
    <header className="site-header">
      <h1 className="logo">FRONT ROW</h1>
      <nav className="nav-bar">
        <a href="#">BROWSE</a>
        <a href="#">SAVED</a>
        <a href="#">MY PROFILE</a>
      </nav>
    </header>
  )
}

function Footer(){
  return (
    <footer className="site-footer">
      <p>FRONT ROW</p>
      <nav className="footer-bar">
        <a href="#">ABOUT</a>
        <a href="#">PRIVACY</a>
        <a href="#">HELP</a>
      </nav>
    </footer>
  )
}

function Card({name, major, year, sharedArtist, isSaved, onToggle}) {

  return (
    <article className="card">
      <div className="card-top">
        <img className="avatar" src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" width="50" height="50" alt="Profile photo of student name">
        </img>
        <div className="card-info">
          <h3>{name}</h3>
          <p>{major} · {year}</p>
        </div>
      </div>
      <div className="card-bottom">
        <p>{sharedArtist}</p>
        <button type="button" className="heart-button" aria-label="Save student" aria-pressed={isSaved} onClick={onToggle}></button>
      </div>
    </article>
  )
}

function App() {
  const [savedIDs, setSavedIDs] = useState([]);
  const [sortBy, setSortBy] = useState("Recommended");

  useEffect(() => {
    console.log("savedIDS updated:", savedIDs);
  }, [savedIDs]);

  useEffect(() => {
    console.log("now filter by:", sortBy);
  }, [sortBy]);

  /*define useeffect*/
  function toggleSave(id){
    // check if the ID is already saved
        if (savedIDs.includes(id)){
          // if the ID is already saved, remove it from the savedIDs array
          setSavedIDs(savedIDs.filter((savedId) => savedId !== id));     
        } else {
          // if the ID is not already saved, add it to the savedIDs array
          setSavedIDs([...savedIDs, id]);
        }   
      }

  return (
    <>
      <NavBar />

      <div className="layout">
        <aside className="filter-box" aria-label="Filters">
        <h2 className="filter-box-title">FILTERS</h2>
        <label for="search">Search</label>
        <input id="search" type="search"></input>
        <label for="sort">Sort</label>
        <select id="sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="Recommended">Recommended</option>
          <option value="Major">Major</option>
          <option value="Year">Year</option>
          <option value="Age">Age</option>
          <option value="School">School</option>
          <option value="Top Artist">Top Artist</option>
        </select>
        </aside>

        <main className="body"> 
          <section className="rec-section" aria-labelledby="rec-heading">
          <h2 id="rec-heading">{sortBy === "Recommended" ? "RECOMMENDED FOR YOU" : "RESULTS"}</h2>

            {sortBy !== "Recommended" && <p>Filtered by {sortBy}</p>}
            
            <div class="card-grid">
              {students.map((student) => (
                <Card
                key={student.id}
                name={student.name}
                major={student.major}
                year={student.year}
                sharedArtist={student.sharedArtist}
                isSaved={savedIDs.includes(student.id)}
                onToggle={() => toggleSave(student.id)}
                />
              ))}

            </div>
          </section>
        </main>
      </div>

      <Footer />
      </>
  )
}

export default App
