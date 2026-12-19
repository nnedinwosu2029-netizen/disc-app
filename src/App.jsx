import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route, Link, useParams } from 'react-router-dom';

//delete later

//actually implemnt sort and filter!
//more ui effects
//desing logo
//spotify + ticketmaster api

const fallbackStudents = [
  {id: 1, firstName: "Sam", lastName: "Smith", major: "Computer Science", graduationYear: 2024, sharedArtist: "Taylor Swift", profilePicture: "https://randomuser.me/api/portraits/men/1.jpg"},
  {id: 2, firstName: "Alex", lastName: "Johnson", major: "Biology", graduationYear: 2025, sharedArtist: "Ed Sheeran", profilePicture: "https://randomuser.me/api/portraits/women/2.jpg"},
  {id: 3, firstName: "Taylor", lastName: "Williams", major: "Mathematics", graduationYear: 2023, sharedArtist: "Adele", profilePicture: "https://randomuser.me/api/portraits/men/3.jpg"},
  {id: 4, firstName: "Jordan", lastName: "Brown", major: "Physics", graduationYear: 2026, sharedArtist: "Drake", profilePicture: "https://randomuser.me/api/portraits/women/4.jpg"},
  {id: 5, firstName: "Morgan", lastName: "Davis", major: "Chemistry", graduationYear: 2024, sharedArtist: "Beyoncé", profilePicture: "https://randomuser.me/api/portraits/men/5.jpg"},
  {id: 6, firstName: "Casey", lastName: "Miller", major: "Engineering", graduationYear: 2025, sharedArtist: "Bruno Mars", profilePicture: "https://randomuser.me/api/portraits/women/6.jpg"},
  {id: 7, firstName: "Riley", lastName: "Wilson", major: "Economics", graduationYear: 2023, sharedArtist: "Kendrick Lamar", profilePicture: "https://randomuser.me/api/portraits/men/7.jpg"},
  {id: 8, firstName: "Jamie", lastName: "Moore", major: "Political Science", graduationYear: 2026, sharedArtist: "Billie Eilish", profilePicture: "https://randomuser.me/api/portraits/women/8.jpg"},
  {id: 9, firstName: "Drew", lastName: "Taylor", major: "History", graduationYear: 2024, sharedArtist: "Post Malone", profilePicture: "https://randomuser.me/api/portraits/men/9.jpg"},
  {id: 10, firstName: "Avery", lastName: "Anderson", major: "Philosophy", graduationYear: 2025, sharedArtist: "Ariana Grande", profilePicture: "https://randomuser.me/api/portraits/women/10.jpg"}
];


//all the cards should be buttons, when u click it goes to corrpeonsing profile view id




//page
function Landing(){
  return <h1>FRONT ROW</h1>
}


function LoadingScreen(){
  return (
    <div className="loading-screen">
      <div className="spinner"></div>
      <p>LOADING . . .</p>
    </div>
  )
}


//page
function MyProfile({myUser, setMyUser, createUser, updateUser, deleteUser}){
  const [isEditing, setIsEditing] = useState(false); /*toggle between viewing your profile and editing it*/
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [major, setMajor] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [image, setImage] = useState(null);

  /*for editing the info fields (for the form)*/
  async function handleSubmit(event){
    event.preventDefault();
    /*myUser.firstName holds your old saved profile data from the server, 
    while the firstName state variable holds what you are currently typing 
    into the form input.*/
    const userData = {
      firstName,
      lastName, 
      email,
      bio,
      major,
      graduationYear,
      image,
      /*If you uploaded a new image file: URL.createObjectURL(image) creates a temporary local browser URL 
      for that file so your picture shows up right away. If you didn't pick a new file (image is null): It 
      falls back to myUser?.profilePicture (the ?. safely checks if myUser exists without crashing if myUser 
      is null), keeping your old profile picture when editing.*/
      profilePicture: image ? URL.createObjectURL(image) : myUser?.profilePicture
    }
    if (myUser && isEditing){ /*updating exisitng profile (there's stuff) */
        const updated = await updateUser(myUser.id, userData);
        console.log("updated user information:", updated);
        setMyUser(updated);
        setIsEditing(false);

    } else { /*creating new profile (blank slate)*/
        const created = await createUser(userData);
        console.log("created new user:", created);
        setMyUser(created);
    }

  }



  /*VIEWING PROFILE*/
  if (myUser && !isEditing){ /*if myUser exists (is not null) and we're in view mode...*/
    return(
    <div className="profile-layout">
      <div className="profile-main-card">
        {/* Top Header */}
        <div className="profile-header">
          {myUser?.profilePicture ? (
            <img
              className="profile-avatar"
              src={myUser.profilePicture}
              alt={`Profile photo of ${myUser.firstName} ${myUser.lastName}`}
            />
          ) : (
            <div className="avatar-placeholder"></div>
          )}
          <div className="profile-title-info">
            <h2>{myUser.firstName} {myUser.lastName}</h2>
            <p>{myUser.age || "--"} · {myUser.graduationYear} · {myUser.major}</p>
            <p>{myUser.bio || "Short Bio..."}</p>
          </div>
        </div>

        {/* Profile Info Grid */}
        <div className="profile-info-grid">
          <InfoField label="Email" value={myUser.email}/>
          <InfoField label="School" value={myUser.school}/>
          <InfoField label="Interests" value={myUser.interests}/>
          <InfoField label="Instagram" value={myUser.instagram}/>
          <InfoField label="Clubs" value={myUser.clubs}/>
        </div>

        {/* Buttons */}
        <div className="buttons my-profile">
        <button 
          type="button" 
          className="edit-profile-button" 
          aria-label="Edit user" 
          onClick={ () => {
            setIsEditing(true), /*switches to editing mode*/
            setFirstName(myUser.firstName),
            setLastName(myUser.lastName),
            setEmail(myUser.email),
            setBio(myUser.bio),
            setMajor(myUser.major),
            setGraduationYear(myUser.graduationYear),
            setImage(null) /*no new photo file has been selected yet*/
            }
          }
        >
          EDIT PROFILE
        </button>

        <button 
          type="button" 
          className="delete-profile-button" 
          aria-label="Delete user" 
          onClick={ async() => {
            try {
              await deleteUser(myUser.id); /*delete user*/
              setMyUser(null); /*set myUser to null*/
              setFirstName(""); /*clear fields*/
              setLastName("");
              setEmail("");
              setBio("");
              setMajor("");
              setGraduationYear("");
              setImage(null)
            } catch(error) {
                console.error("Failed to delete user:", error);
            }
          }}
        >
          DELETE PROFILE
        </button>
        </div>

      </div>
    </div>
    )
  }
  /*EDITING MODE*/
  if (!myUser || isEditing){ /*if myUser (profile) does not exist and we're in ediitng mode (update or create)....*/
    return(
    <div className="profile-layout">
      <div className="profile-main-card">
        {/* Top Header */}
        <div className="profile-header">
          {myUser?.profilePicture ? (
            <img
              className="profile-avatar"
              src={myUser.profilePicture}
              alt={`Profile photo of ${myUser.firstName} ${myUser.lastName}`}
            />
          ) : (
            <div className="avatar-placeholder"></div>
          )}
          <div className="profile-title-info">
            <h2>{isEditing ? "EDIT PROFILE" : "CREATE PROFILE"}</h2>
            <p>{myUser?.age || "--"} · {myUser.graduationYear} · {myUser.major}</p>
            <p>{myUser.bio || "Short Bio..."}</p>
          </div>
        </div>

        {/* Profile Info Grid */}
        <form onSubmit={handleSubmit}>
            <div className="profile-info-grid">
              <div className="info-field">
                <label className="field-label">First Name</label>
                {/* Displays `firstName` in a required styled box, and updates `firstName` with `event.target.value` whenever the user types */}
                <input 
                className="field-box" 
                value={firstName} 
                onChange={(event) => setFirstName(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Last Name</label>
                <input 
                className="field-box" 
                value={lastName} 
                onChange={(event) => setLastName(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Email</label>
                <input 
                className="field-box" 
                type="email"
                value={email} 
                onChange={(event) => setEmail(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Bio</label>
                <input 
                className="field-box" 
                value={bio} 
                onChange={(event) => setBio(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Major</label>
                <input 
                className="field-box" 
                value={major} 
                onChange={(event) => setMajor(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Year</label>
                <input 
                className="field-box" 
                type="number"
                value={graduationYear} 
                onChange={(event) => setGraduationYear(event.target.value)} 
                required 
                />
              </div>

              <div className="info-field">
                <label className="field-label">Upload Image</label>
                <input 
                className="field-box" 
                type="file"
                accept="image/*"
                onChange={(event) => setImage(event.target.files[0])} 
                required 
                />
              </div>
          </div>

          {/* Buttons */}
          <div className="buttons my-profile">
            <button 
              type="submit" 
              className="save-profile-button" 
              aria-label="Save"   
            >
            SAVE
            </button>
            <button 
              type="button" 
              className="cancel-profile-button" 
              aria-label="Cancel" 
              onClick={() => isEditing && setIsEditing(false)}      
            >
            CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
    )




  }


  }


//page
function Saved({students, savedIDs, toggleSave}){

  const savedIDSet = new Set(savedIDs); //makes lookups instantaneous
  const savedStudents = students.filter((student) => savedIDSet.has(student.id));
  if (savedStudents.length === 0) { /*if there are no saved students...*/
    return(
      <div className="empty-saved">
        <p>No saved students yet.</p>
        <Link to="/browse" className="browseBtn">
          BROWSE
        </Link>
      </div>
    )

  }
  return (
    <main className="body"> 
      <section className="rec-section" aria-labelledby="saved-heading">
        <h2 id="saved-heading">SAVED PROFILES</h2>
          <div className="saved-card-grid">
          {savedStudents.map((student) => (
            <Card
              key={student.id}
              id={student.id}
              variant="saved"
              firstName={student.firstName}
              lastName={student.lastName}
              email={student.email}
              bio={student.bio}
              major={student.major}
              graduationYear={student.graduationYear}
              profilePicture={student.profilePicture}
              sharedArtist={student.sharedArtist}
              isSaved={true}
              onToggle={() => toggleSave(student.id)}
              />
              ))}
          </div>
        </section>
    </main>          

  )
}

function InfoField ({label, value, fallback = "Not listed."}){
  return (
    <div className="info-field">
      <span className="field-label">{label}</span>
      <div className="field-box">{value|| fallback}</div>
    </div>
  ) 
}

//page
function ProfileView({savedIDs, toggleSave, getUserById}){
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  const isMatched = false; /*PLACEHOLDER UNTIL MUTIAL MATCHING IN HW 7*/

  useEffect(() => {
    async function loadUser(){
      const user = await getUserById(id); //waits for promise to resolve
      console.log("user from API:", user);
      setStudent(user); //saves the array of users to the students state variable
      setIsLoading(false); //hides loading screen
    }

    loadUser();

  }, [id]);


  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!student){
    return(
      <div className="empty-saved">
        <p>Student not found.</p>
        <Link to="/browse" className="browseBtn">
          BROWSE
        </Link>
      </div>
    )
  }

  return (
    <div className="profile-layout">
      <div className="profile-main-card">
        {/* Top Header */}
        <div className="profile-header">
          <img
            className="profile-avatar"
            src={student.profilePicture}
            alt={`Profile photo of ${student.firstName} ${student.lastName}`}
          />
          <div className="profile-title-info">
            <h2>{student.firstName} {student.lastName}</h2>
            <p>{student.age || "--"} · {student.graduationYear} · {student.major}</p>
            <p>{student.bio || "Short Bio..."}</p>
          </div>
          <button
            type="button"
            className="heart-button profile-heart" 
            aria-label="Save student"
            aria-pressed={savedIDs.includes(student.id)}
            onClick={() => toggleSave(student.id)}
          ></button>
        </div>

        {/* Top Artists */}
        <div className="top-artists">
          <h3>TOP ARTISTS</h3>
          <div className="artist-pills">
            <span className="artist-pill">{student.sharedArtist || "Artist"}</span>
            <span className="artist-pill">Artist</span>
            <span className="artist-pill">Artist</span>
          </div>
        </div>

        {/* Profile Info Grid */}
        <div className="profile-info-grid">
          <InfoField label="Email" value={isMatched ? student.email : "🔒 Unlocks when you both save each other."}/>
          <InfoField label="School" value={student.school}/>
          <InfoField label="Interests" value={student.interests}/>
          <InfoField label="Instagram" value={isMatched ? student.instagram : "🔒 Unlocks when you both save each other."}/>
          <InfoField label="Clubs" value={student.clubs}/>
        </div>

        {/* Concert Card */}
          <div className="concerts-card">
            <h3>CONCERTS YOU MATCH ON</h3>
            <p>
            {isMatched
              ? `Upcoming show: ${student.sharedArtist} Tour`
              : "🔒 Locked. Unlocks when you both save each other."}
          </p>
          </div>
        </div>
    </div>
  
  );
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

function Card({id, firstName, lastName, major, graduationYear, profilePicture, sharedArtist, isSaved, onToggle, variant="browse"}) {

  return (
    <article className={variant === "saved" ? "saved-card" : "card"}>
      <Link to={`/profileView/${id}`} className="card-link">
        <div className="card-top">
          <img className="avatar" src={profilePicture} width="50" height="50" alt={`Profile photo of ${firstName} ${lastName}`}/>
          <div className="card-info">
            <h3>{firstName} {lastName}</h3>
            <p>{major} · {graduationYear}</p>
            {variant === "saved" && <p>{sharedArtist}</p>}
          </div>
        </div>
      </Link>
        <div className="card-bottom">
          {variant === "saved" ? (
            <div className="saved-actions">
              {/*<button type="button" className="contact-btn">CONTACT</button>
              <button type="button" className="match-btn">CONCERT MATCH</button> */}
              <button 
                type="button" 
                className="heart-button" 
                aria-label="Save student" 
                aria-pressed={isSaved} 
                onClick={onToggle}
              ></button>
            </div>
        ) : (
          <>
          <p>{sharedArtist}</p>
          <button 
          type="button" 
          className="heart-button" 
          aria-label="Save student" 
          aria-pressed={isSaved} 
          onClick={onToggle}
          ></button>
          </>
        )}
        </div>
    </article>
  );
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
                variant="browse"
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
  const [myUser, setMyUser] = useState(null);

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
      console.log("users from API:", users);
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
  try {
    //pause until the server answers and sends back the data
    const response = await fetch("https://disc-assignment-5-users-api-aq7m.onrender.com/api/users");
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
    }

    //pause until the browser unpacks that data into a JS array of objects
    const users = await response.json();
    return users;  

  } catch (error) {
    console.error("Failed to fetch users:", error); //runs if wi-fi fails or if we threw an error above
    return fallbackStudents; // displays hardcoded studnets if fetch fails
  }
}

async function getUserById(id){
  try {
    const response = await fetch(`https://disc-assignment-5-users-api-aq7m.onrender.com/api/users/${id}`, {
      method: "GET"
    }); 

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
    }
    const user = await response.json();
    return user;  
  } catch (error) {
    console.error(`Failed to fetch user ${id}:`, error); 
    return students.find(student => student.id === parseInt(id)); //parseInt = converts string to number
  }
}

async function createUser(userData){
  try {
      /*send data to an API*/
      const formData = new FormData();
      formData.append("firstName", userData.firstName);
      formData.append("lastName", userData.lastName);
      formData.append("email", userData.email);
      formData.append("bio", userData.bio);
      formData.append("major", userData.major);
      formData.append("graduationYear", userData.graduationYear);
      if (userData.image) { //checks if image file is provided
        formData.append("image", userData.image);
      }

      const response = await fetch("https://disc-assignment-5-users-api-aq7m.onrender.com/api/users", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
      }

      const newUser = await response.json();
      return newUser;  

  } catch(error){
      console.error(`Failed to create user ${userData.id}:`, error); 
      const newUser = {
        ...userData,
        id: Date.now(), //temporary ID for the new user
        profilePicture: userData.profilePicture || null //temporary profile picture for the new user
      };    
      setStudents([...students, newUser]); //adds the new user to the students state variable even if the fetch fails
      return newUser;
  }
}

async function updateUser(id, userData){
  try {
      const formData = new FormData();
      formData.append("firstName", userData.firstName);
      formData.append("lastName", userData.lastName);
      formData.append("email", userData.email);
      formData.append("bio", userData.bio);
      formData.append("major", userData.major);
      formData.append("graduationYear", userData.graduationYear);
      if (userData.image) { //checks if image file is provided
        formData.append("image", userData.image);
      }

      const response = await fetch(`https://disc-assignment-5-users-api-aq7m.onrender.com/api/users/${id}`, {
        method: "PUT",
        body: formData
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); 
      }

      const updatedUser = await response.json();
      return updatedUser;  

  } catch(error){
      console.error(`Failed to update user ${userData.id}:`, error); 
      const existing = students.find(student => student.id === parseInt(id));
      const updatedUser = {
        ...existing,
        ...userData,
        id: parseInt(id)
      };


      setStudents((prevStudents) => prevStudents.map((student) => student.id === id ? updatedUser : student)); //updates the user in the students state variable even if the fetch fails
      return userData;
    }
}


async function deleteUser(id){
  try {
    const response = await fetch(`https://disc-assignment-5-users-api-aq7m.onrender.com/api/users/${id}`, {
      method: "DELETE"
    }); 
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
    }
    return true;  
  } catch (error) {
    console.error(`Failed to delete user ${id}:`, error); 
    setStudents(students.filter((student) => student.id !== id));
    return true;
  }
}


if (isLoading) {
  return <LoadingScreen />;
}

  return (
    <>
     {/* Navigation */}
     <NavBar />
     

    <div className="page-content">
    {/* Routes */}
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/profileView/:id" element={
        <ProfileView 
          savedIDs={savedIDs}
          toggleSave={toggleSave}
          getUserById={getUserById}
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

      <Route path="/saved" element={
        <Saved 
          students={students}
          savedIDs={savedIDs}
          toggleSave={toggleSave} 
          />
        } 
      />

      <Route path="/myprofile" element={
        <MyProfile
          myUser={myUser}
          setMyUser={setMyUser}
          createUser={createUser} 
          updateUser={updateUser}
          deleteUser={deleteUser}
        />
        } 
      />





    </Routes>
    </div>

    {/* Footer */}
    <Footer />
    
    </>
  );
}


export default App;
