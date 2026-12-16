import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route, Link, useParams } from 'react-router-dom';

//delete later
/*
const students = [
  {id: 1, name: "Sam", major: "Computer Science", year: "Sophomore", sharedArtist: "Taylor Swift"},
  {id: 2, name: "Jules", major: "Art History", year: "Senior", sharedArtist: "Beyoncé"},
  {id: 3, name: "Alex", major: "Biology", year: "Junior", sharedArtist: "Ed Sheeran"},
  {id: 4, name: "Taylor", major: "Psychology", year: "Freshman", sharedArtist: "Adele"},
  {id: 5, name: "Jordan", major: "Business", year: "Senior", sharedArtist: "Drake"},
  {id: 6, name: "Morgan", major: "Engineering", year: "Sophomore", sharedArtist: "Kendrick Lamar"}
];
*/

//all the cards should be buttons, when u click it goes to corrpeonsing profile view id




//three
function Landing(){
  return <div>Landing</div>
}

//one
function LoadingScreen(){
  return <div>Loading...</div>
}

//two
function ProfileView({savedIDs, students, toggleSave}){
  const { id } = useParams();
  return <p>Hello, {id}. </p>
}


function NavBar(){
  return (
    <header className="site-header">
      <h1 className="logo">FRONT ROW</h1>
      <nav className="nav-bar">
        <Link to="/browse">BROWSE</Link>
        <Link to="/saved">SAVED</Link>
        <Link to="/myprofile">MY PROFILE</Link>
      </nav>
    </header>
  )
}

function Footer(){
  return (
    <footer className="site-footer">
      <p>FRONT ROW</p>
      <nav className="footer-bar">
        <Link to="/about">ABOUT</Link>
        <Link to="/privacy">PRIVACY</Link>
        <Link to="/help">HELP</Link>
      </nav>
    </footer>
  )
}

function Card({id, firstName, lastName, major, graduationYear, profilePicture, sharedArtist, isSaved, onToggle}) {

  return (
    <article className="card">
      <Link to={`/profileview/${id}`} className="card-link">
        <div className="card-top">
          <img className="avatar" src={profilePicture} width="50" height="50" alt="Profile photo of student name"/>
          <div className="card-info">
            <h3>{firstName} {lastName}</h3>
            <p>{major} · {graduationYear}</p>
          </div>
        </div>
      </Link>
        <div className="card-bottom">
          <p>{sharedArtist}</p>
          <button 
          type="button" 
          className="heart-button" 
          aria-label="Save student" 
          aria-pressed={isSaved} 
          onClick={onToggle}
          >
          </button>
        </div>
    </article>
  )
}


function Browse({students, savedIDs, sortBy, setSortBy, toggleSave}) {
  return (
    <>
      <div className="layout">
        <aside className="filter-box" aria-label="Filters">
        <h2 className="filter-box-title">FILTERS</h2>
        <label htmlFor="search">Search</label>
        <input id="search" type="search"></input>
        <label htmlFor="sort">Sort</label>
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

            <p>
              {sortBy === "Recommended" ? "Ranked by shared top artists" : `Filtered by ${sortBy.toLowerCase()}`}
            </p>
            
            <div className="card-grid">
              {students.map((student) => (
                <Card
                key={student.id}
                id={student.id}
                firstName={student.firstName}
                lastName={student.lastName}
                email={student.email}
                bio={student.bio}
                major={student.major}
                graduationYear={student.graduationYear}
                profilePicture={student.profilePicture}
                sharedArtist={student.sharedArtist}
                /* Tells the card whether this student is currently 
                in your saved list (true or false) so the heart 
                button knows whether to look "liked."*/
                isSaved={savedIDs.includes(student.id)}
                /* The action that runs when you click the heart 
                button, adding or removing that student's ID 
                from your savedIDs list.*/
                onToggle={() => toggleSave(student.id)}
                />
              ))}

            </div>
          </section>
        </main>
      </div>
    </>
  )
}

function App() {
  // state variables
  const [students, setStudents] = useState([]); //start with an empty array so .map() dosen't crash while waiting for the fetch to finish
  const [savedIDs, setSavedIDs] = useState([]);
  const [sortBy, setSortBy] = useState("Recommended");
  const [isLoading, setIsLoading] = useState(true);

  // effects
  useEffect(() => {
    console.log("savedIDS updated:", savedIDs);
  }, [savedIDs]);

  useEffect(() => {
    console.log("now filter by:", sortBy);
  }, [sortBy]);

  //call async fetch function inside useEffect
  useEffect(() => {
    async function loadAllUsers(){
      const users = await getAllUsers(); //waits for promise to resolve
      setStudents(users); //saves the array of users to the students state variable
      setIsLoading(false); //hides loading screen
    }

    loadAllUsers();

  }, []); //only run upon initial render

  // function to toggle the saved state of a student ID (heart button)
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

  // grabs users from the database and sets them to the students state variable
  async function getAllUsers(){
    //pause until the server answers and sends back the data
    const response = await fetch("https://disc-assignment-5-users-api-iyct.onrender.com/api/users");
    //pause until the browser unpacks that data into a JS array of objects
    const users = await response.json();
    return users;  
  }

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
     {/* Navigation */}
     <NavBar />
     


    {/* Routes */}
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/profileview/:id" element={
        <ProfileView 
          savedIDs={savedIDs}
          toggleSave={toggleSave}
            />
          } 
        />
      <Route path="/browse" element={
        <Browse 
          savedIDs={savedIDs}
          students={students}
          sortBy={sortBy}
          setSortBy={setSortBy}
          toggleSave={toggleSave} 
          />
        } 
      />





    </Routes>

    {/* Footer */}
    <Footer />
    
    </>
  )
}

export default App
