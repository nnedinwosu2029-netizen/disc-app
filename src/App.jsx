import { useState, useEffect, useContext } from 'react'
import './App.css'
import { Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { supabase } from "./supabase"; /*import supabase functions*/
import { useNavigate } from 'react-router-dom'; /*allows buttons to navigate to different page*/
import { AuthContext } from "./AuthContext";
import { ProtectedRoute } from "./ProtectedRoute";

/*image: the raw File object you select on your computer and send to the server inside FormData. */
/*profilePicture: the hosted image URL string the server sends back to you in the user object the <img> tag can display it.*/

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
  return (
    <div className="landing-layout">
      <h1>FRONT ROW</h1>
        <p>
          Get closer to your crowd. Your top artists, matched with<br />
          Northwestern students who love them to.
        </p>
      <Link to="/login" className="landing-btn">ENCORE</Link>
    </div>
  );
}

function CheckEmail(){
  return (
    <div className="empty-saved">
      <h2>CHECK YOUR EMAIL</h2>
      <p>Click the link we sent you to confirm your account.</p> 
      <Link to="/login" className="browseBtn">LOG IN</Link>
    </div>
  );
}




function LogIn(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event){
    event.preventDefault();

    /*check that email is valid*/
    if (!email.endsWith('@u.northwestern.edu')){
      alert('Please enter a valid Northwestern email.')
      return;
    }

    /*log in an existing user with an email and password -> creates a session*/
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) {
      console.error("Failed to log in user:", error); 
      alert(error.message);
      return;
    } 
    console.log("Log in successful:", data);

    navigate('/myprofile'); 
  }


  return (
    <form onSubmit={handleSubmit} className="login-layout">
      <div className="login-box">
        <div className="welcome-text">
          <h2>WELCOME BACK!</h2>
          <p>Log in with your Northwestern email.</p>
        </div>
        <div className="form-fields">
            <FormField label="Email" value={email} onChange={setEmail} type = "email" required span={6} />
            <FormField label="Password" value={password} onChange={setPassword} type = "password" required span={6} />
        </div>
        <button type="submit" className="login-btn"> 
            LOG IN
        </button>
        <div className="sign-up-row">
          <p>Don't have account?{" "}
            <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </form>
    )
}

function SignUp(){
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();



  async function handleSubmit(event){
    event.preventDefault();

    /*check that email is valid*/
    if (!email.endsWith('@u.northwestern.edu')){
      alert('Please enter a valid Northwestern email.')
      return;
    }
    /*check that passwords match*/
    if (!(password === confirmPassword)){
      alert('Please ensure your passwords match.')
      return;
    }

    /*adds new user to supabase database -> creates a session*/
    /*window.location.origin is the first part of whatever site you're on:*/
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        emailRedirectTo: `${window.location.origin}/myprofile`, 
        data: {
          first_name: firstName,
          last_name: lastName,
        }
      }
    })

    if (error) {
      console.error("Failed to sign up new user:", error); 
      alert(error.message);
      return;
    } 
    console.log("Sign up successful", data);
    navigate(data.session ? '/myprofile' : '/checkemail');
  }

  return (
    <form onSubmit={handleSubmit} className="signup-layout">
      <div className="signup-box">
        <div className="welcome-text">
          <h2>WELCOME!</h2>
          <p>Sign up with your Northwestern email.</p>
        </div>
        <div className="form-fields">
          <FormField label="First Name" value={firstName} onChange={setFirstName} required span={6} />
          <FormField label="Last Name" value={lastName} onChange={setLastName} required span={6} />
          <FormField label="Email" value={email} onChange={setEmail} type = "email" required span={6} />
          <FormField label="Password" value={password} onChange={setPassword} type = "password" required span={6} />
          <FormField label="Confirm Password" value={confirmPassword} onChange={setConfirmPassword} type = "password" required span={6} />
        </div>
        <button type="submit" className="signup-btn"> 
           SIGN UP
        </button>
      </div>
    </form>
  )
}





function LoadingScreen(){
  return (
    <div className="loading-screen">
      <div className="spinner"></div>
      <p>LOADING . . .</p>
    </div>
  )
}

/*displays read-only text for view mode*/
function InfoField({ label, value, fallback = "", span = 2 }) {
  return (
    <div className={`info-field span-${span}`}>
      <span className="field-label">{label}</span>
      <div className="field-box">{value || fallback}</div>
    </div>
  );
}
/*renders an editable input box for edit/crete mode*/
/*span is a custom prop to control how many columns wide a field stretches inside the a 6-column grid*/
function FormField({ label, value, onChange, type = "text", required = false, span = 2, min, max }) {
  return (
    <div className={`info-field span-${span}`}>
      <label className="field-label">{label}</label>
      <input
        className="field-box"
        type={type}
        value={value}
        min={min}
        max={max}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      />
    </div>
  );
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

  const [age, setAge] = useState("");
  const [school, setSchool] = useState("");
  const [interests, setInterests] = useState("");
  const [instagram, setInstagram] = useState("");
  const [clubs, setClubs] = useState("");

  const [spotifyConnected, setSpotifyConnected] = useState(false);
  const isViewMode = myUser && !isEditing;

  /*for editing the info fields (for the form)*/
  async function handleSubmit(event){
    event.preventDefault(); /*stops a web browser from executing the default action normally triggered by an event*/
    /*myUser.firstName holds your old saved profile data from the server, 
    while the firstName state variable holds what you are currently typing 
    into the form input.*/
    const userData = {
      firstName,
      lastName, 
      email,
      major,
      /*stores as integer instead of text (Postgres rejects "" for an integer column)*/
      graduationYear: graduationYear ? Number(graduationYear) : null,
      bio,
      /*If you uploaded a new image file: URL.createObjectURL(image) creates a temporary local browser URL 
      for that file so your picture shows up right away. If you didn't pick a new file (image is null): It 
      falls back to myUser?.profilePicture (the ?. safely checks if myUser exists without crashing if myUser 
      is null), keeping your old profile picture when editing.*/
      /*pass along whatever the saved user already has*/
      profilePicture: myUser?.profilePicture,
      age: age ? Number(age) : null, 
      school,
      interests,
      instagram,
      clubs, 
      spotifyConnected,
      /*topArtists has no form field, so there's no state variable to read. 
      This line passes through whatever the saved user already has. For a 
      brand-new profile, myUser is null, so the ?. makes it undefined.*/
      topArtists: myUser?.topArtists 
    }
    if (myUser && isEditing){ /*updating exisitng profile (there's stuff) */
        const updated = await updateUser(myUser.id, userData);
        console.log("updated user information:", updated);
        if (!updated){
          alert("Unable to save your profile.")
          return; // keeps the form open with your typing
        }
        setMyUser(updated);
        setIsEditing(false);

    } else { /*creating new profile (blank slate)*/
        const created = await createUser(userData);
        console.log("created new user:", created);
        if (!created){
          alert("Unable to create your profile. Are you logged in?");
          return; // keeps the form open with your typing
        }
        setMyUser(created);
    }

  }

  


  /*extracted edit button click handler*/
  function startEditing() {
    setIsEditing(true); /*switches to ediitng mode*/
    setFirstName(myUser.firstName || "");
    setLastName(myUser.lastName || "");
    setEmail(myUser.email || "");
    setBio(myUser.bio || "");
    setMajor(myUser.major || "");
    setGraduationYear(myUser.graduationYear || "");
    setAge(myUser.age || "");
    setSchool(myUser.school || "");
    setInterests(myUser.interests || "");
    setInstagram(myUser.instagram || "");
    setClubs(myUser.clubs || "");
    setSpotifyConnected(Boolean(myUser.spotifyConnected));
    setImage(null); /*no new photo has been selected yet -> we don't need to send the API a new photo since it hasnt been altered*/
  }


  /*extracted delete button click handler*/
  async function handleDelete() {
    try {
      const deleted = await deleteUser(myUser.id); /*deletes user*/
      if (!deleted){
        alert("Unable to delete your profile.");
        return;
      }
      setMyUser(null); /*set user to null -> user no longer exists*/
      setFirstName(""); /*clear fields -> clear data from API*/
      setLastName("");
      setEmail("");
      setBio("");
      setMajor("");
      setGraduationYear("");
      setAge("");
      setSchool("");
      setInterests("");
      setInstagram("");
      setClubs("");
      setSpotifyConnected(false);
      setImage(null);
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  }

  /* 
 * Determines which image URL to display in the profile avatar circle:
 * 1. View Mode: Shows the user's currently saved profilePicture.
 * 2. Edit/Create Mode (with a newly selected file): Generates a temporary local preview URL via URL.createObjectURL(image).
 * 3. Edit/Create Mode (no new file selected): Falls back to the existing profilePicture (or undefined if creating a new user, showing the pink placeholder).
 */
  const previewUrl = isViewMode
    ? myUser?.profilePicture
    : image
      ? URL.createObjectURL(image)
      : myUser?.profilePicture;

  /*checks Spotify status from 'myUser' in view mode*/
  const isSpotifyActive = Boolean(myUser?.spotifyConnected)

  return (
    <form onSubmit={handleSubmit} className="edit-profile-layout">
      {/* Left Column */}
      <div className="edit-profile-left">
        {previewUrl ? (
          <img
            className="large-avatar"
            src={previewUrl}
            alt="Profile avatar"
          />
        ) : (
          <div className="large-avatar default-avatar"></div>
        )}

        {/*only show UPLOAD PHOTO button when creating or editing */}
        {!isViewMode && (
          <>
            <label htmlFor="photo-upload" className="upload-photo-btn">
              UPLOAD PHOTO
            </label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(event) => setImage(event.target.files[0])}
            />
          </>
        )}

        {/*swap between read-only bio box (view) and editable textarea (edit/create) */}
        {isViewMode ? (
          <p className="view-bio-text">{myUser.bio || ""}</p>
        ) : (
          <div className="info-field">
            <label className="field-label" htmlFor="bio-input">Short Bio*</label>
            <textarea
              id="bio-input"
              className="field-box bio-textarea"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              required
            />
          </div>
        )}
      </div>

      {/* Right Column */}
      <div className="edit-profile-right">
        {/* dynamic heading based on view, edit, or create */}
        <h2>
          {isViewMode
            ? `${myUser.firstName} ${myUser.lastName}`
            : isEditing
              ? "EDIT YOUR PROFILE"
              : "CREATE YOUR PROFILE"}
        </h2>

        {/*6-column staggered grid with `span={1}`, `span={2}`, and `span={4}`*/}
        <div className="staggered-grid">
          {isViewMode ? (
            <>
              <InfoField label="First Name" value={myUser.firstName} span={2} />
              <InfoField label="Last Name" value={myUser.lastName} span={2} />
              <InfoField label="Year" value={myUser.graduationYear} span={1} />
              <InfoField label="Age" value={myUser.age} span={1} />

              <InfoField label="Email" value={myUser.email} span={2} />
              <InfoField label="Major(s)" value={myUser.major} span={2} />
              <InfoField label="Interests" value={myUser.interests} span={2} />

              <InfoField label="School" value={myUser.school} span={4} />
              <InfoField label="Instagram" value={myUser.instagram} span={2} />

              <InfoField label="Clubs/Organizations" value={myUser.clubs} span={4} />
              {/* spotify status badge in view mode */}
              <div className={`spotify-status span-2 ${isSpotifyActive ? "connected" : "disconnected"}`}>
                {isSpotifyActive ? "SPOTIFY CONNECTED" : "SPOTIFY NOT CONNECTED"}
              </div>
            </>
          ) : (
            <>
              <FormField label="First Name*" value={firstName} onChange={setFirstName} required span={2} />
              <FormField label="Last Name*" value={lastName} onChange={setLastName} required span={2} />
              <FormField label="Year*" type="number" value={graduationYear} onChange={setGraduationYear} required span={1} min={2025} max={2030} />
              <FormField label="Age" type="number" value={age} onChange={setAge} span={1} min={16} max={99}/>

              <FormField label="Email*" type="email" value={email} onChange={setEmail} required span={2} />
              <FormField label="Major(s)*" value={major} onChange={setMajor} required span={2} />
              <FormField label="Interests" value={interests} onChange={setInterests} span={2} />

              <div className="info-field span-4">
                <label className="field-label" htmlFor="school-select">School</label>
                <select
                  id="school-select"
                  className="field-box"
                  value={school}
                  onChange={(event) => setSchool(event.target.value)}
                >
                  <option value=""></option>
                  <option value="Bienen">Bienen</option>
                  <option value="McCormick">McCormick</option>
                  <option value="Medill">Medill</option>
                  <option value="SESP">SESP</option>
                  <option value="SOC">SOC</option>
                  <option value="Weinberg">Weinberg</option>
                </select>
              </div>

              <FormField label="Instagram" value={instagram} onChange={setInstagram} span={2} />

              <FormField label="Clubs/Organizations" value={clubs} onChange={setClubs} span={4} />
              {/*interactive connect/disconnect spotify toggle button in edit/create Mode */}
              <button
                type="button"
                className={`spotify-btn span-2 ${spotifyConnected ? "connected" : ""}`}
                onClick={() => setSpotifyConnected((prev) => !prev)}
              >
                {spotifyConnected ? "DISCONNECT SPOTIFY" : "CONNECT SPOTIFY"}
              </button>
            </>
          )}
        </div>

        {/*bottom button bar for both view and edit/create modes */}
        <div className="form-submit-row">
          {isViewMode ? (
            <>
              <button key="edit" type="button" className="save-changes-btn" onClick={startEditing}>
                EDIT PROFILE
              </button>
              <button type="button" className="delete-profile-button" onClick={handleDelete}>
                DELETE PROFILE
              </button>
            </>
          ) : (
            <>
              {/*Different keys make React create a new button instead of reusing the old on*/}
              <button key="save" type="submit" className="save-changes-btn"> 
                SAVE PROFILE
              </button>
              {isEditing && (
                <button
                  type="button"
                  className="cancel-profile-button"
                  onClick={() => setIsEditing(false)}
                >
                  CANCEL
                </button>
              )}
            </>
          )}
          </div>
      </div>
    </form>
  );
}


         
    


      



//page
function Saved({students, savedIDs, matchedIDs, toggleSave}){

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
              major={student.major}
              graduationYear={student.graduationYear}
              profilePicture={student.profilePicture}
              topArtists={student.topArtists}
              isSaved={true}
              isMatched={matchedIDs.includes(Number(student.id))}
              onToggle={() => toggleSave(student.id)}
              />
              ))}
          </div>
        </section>
    </main>          

  )
}


//page
function ProfileView({savedIDs, toggleSave, students, isLoading, matchedIDs, myUser}){
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id)); /*make ProfileView use the same data as Browse (pull from Supabase data) -> pass it students array (based on Supabase), then look the user up*/
  const isMatched = matchedIDs.includes(Number(id)); 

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



  /*compute shared artists*/
  const sharedArtists = myUser?.topArtists?.filter((a) => student.topArtists?.includes(a)) ?? [];

  return (
    <div className="profile-layout">
      <div className="profile-main-card">
        {/* Top Header */}
        <div className="profile-header">
          {student.profilePicture ? (
            <img
              className="profile-avatar"
              src={student.profilePicture}
              alt={`Profile photo of ${student.firstName} ${student.lastName}`}
            />
          ) : (
            <div className="avatar default-avatar"></div>
          )}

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
            {(student.topArtists ?? []).map((artist) => ( /*?? [] = if the result is missing, use an empty array*/
              <span key={artist} className="artist-pill">{artist}</span>   
            ))}
          </div>
        </div>


        <div className="shared-artists">
          <h3>SHARED ARTISTS</h3>
          <div className="artist-pills">
            {(sharedArtists).map((artist) => (
              <span key={artist} className="artist-pill">{artist}</span>   
            ))}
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
  const { isLoggedIn, logout } = useContext(AuthContext);
  return (
    <header className="site-header">
      <h1 className="logo">FRONT ROW</h1>
      <nav className="nav-bar">
        {isLoggedIn ? (
          <>
            <Link to="/browse">BROWSE</Link>
            <Link to="/saved">SAVED</Link>
            <Link to="/myprofile">MY PROFILE</Link>
            <button type="button" onClick={logout}>LOG OUT</button>
          </>
        ) : (
          <>
            <Link to="/login">LOG IN</Link>
            <Link to="/signup">SIGN UP</Link>
          </>
        )}   
      </nav>
    </header>
  )
}

function Footer(){
  return (
    <footer className="site-footer">
      <p>FRONT ROW</p>
      <nav className="footer-bar">
        {/*
        <Link to="/about">ABOUT</Link>
        <Link to="/privacy">PRIVACY</Link>
        <Link to="/help">HELP</Link>
        */}
      </nav>
    </footer>
  )
}

function Card({id, firstName, lastName, email, major, graduationYear, profilePicture, topArtists, isSaved, isMatched, onToggle, variant="browse"}) {


  return (
    <article className={variant === "saved" ? "saved-card" : "card"}>
      <Link to={`/profileView/${id}`} className="card-link">
        <div className="card-top">
          { profilePicture ? (
            <img 
              className="avatar" 
              src={profilePicture} 
              width="50" height="50" 
              alt={`Profile photo of ${firstName} ${lastName}`}
            />
          ) : (
            <div className="avatar default-avatar"></div>
          )}
          <div className="card-info">
            <h3>{firstName} {lastName}</h3>
            <p>{major} · {graduationYear}</p>
            {variant === "saved" && <p>{topArtists?.[0]}</p>}
          </div>
        </div>
      </Link>
        <div className="card-bottom">
          {variant === "saved" ? (
            <div className="saved-actions">
              {isMatched && ( 
                <div>
                  <a className="contact-btn" href={`mailto:${email}`}>CONTACT</a>
                  {/*<Link to="/concerts" className="match-btn">CONCERT MATCH</Link>*/}
                </div>
                )
              }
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
          <p>{topArtists?.[0]}</p>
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


function Browse({students, savedIDs, toggleSave, myUser}) {
  const [search, setSearch] = useState(""); // text typed in the search box
  const [filterBy, setFilterBy] = useState(""); //category picked: school, major, etc.
  const [filterValue, setFilterValue] = useState(""); //option picked within the category: McCormick, Biology, etc.

  // counts how many top artists this student shares with myUser
  function sharedCount(student){
    if (!student.topArtists || !myUser?.topArtists){
      return 0;
    }
    const sharedArtists = myUser.topArtists.filter((artist) => (
      student.topArtists.includes(artist)
      ));

    return sharedArtists.length;
  }

  // filter to get everyone except myUser
  const others = students.filter((student) => (student.id !== myUser?.id));
  // lowercase so search ignores capitals
  const query = search.toLowerCase();
  
  const results = others.filter((student) => {
    // students whose name, major, or artists match the search
    const matchesSearch =
      student.firstName.toLowerCase().includes(query) ||
      student.lastName.toLowerCase().includes(query) ||
      student.major?.toLowerCase().includes(query) ||
      student.topArtists?.some((artist) => artist.toLowerCase().includes(query))
    // students whose valeu macthes the specified filter
    const matchesFilter = filterValue === "" || filterValue === String(student[filterBy]);

    return matchesSearch && matchesFilter;
});


  // default results is recommended (sort by most shared artists), otherwise show whatever is given by search and filters
  const shownUsers = filterBy === ""
    ? [...results].sort((a,b) => sharedCount(b) - sharedCount(a))
    : results;

  // dropdown choices: get each student's filterBy value, drop empty ones, remove duplicates (Set), turn back into an array (...), then sort alphabetically.
  const options = [... new Set(others.map ((s) => s[filterBy]).filter(Boolean))].sort();


 

  return (
    <>
      <div className="layout">
        <aside className="filter-box" aria-label="Filters">
        <h2 className="filter-box-title">FILTERS</h2>
        <label htmlFor="search">Search</label>
        {/* update search state with the input's text on every keystroke, which re-filters the list */}
        <input id="search" value={search} onChange={(event) => setSearch(event.target.value)} type="search"></input>
        <label htmlFor="sort">Filter</label>
        <select id="sort" value={filterBy} onChange={(event) => {setFilterBy(event.target.value); setFilterValue("");}}>
          <option value="">Recommended</option> {/*based on how many top artists you share*/}
          <option value="major">Major</option>
          <option value="graduationYear">Year</option>
          <option value="age">Age</option>
          <option value="school">School</option>
        </select>
        {filterBy && (
          <select value={filterValue} onChange={(event) => setFilterValue(event.target.value)}>
          <option value="">All</option>
          {(options.map ((optionValue) => 
            <option key={optionValue} value={optionValue}>{optionValue}</option>
          ))}
          </select>
        )}
        </aside>

        <main className="body"> 
          <section className="rec-section" aria-labelledby="rec-heading">
          <h2 id="rec-heading">{filterBy === "" ? "RECOMMENDED FOR YOU" : "RESULTS"}</h2>

            <p>
              {filterBy === "" && "Ranked by shared top artists"}
            </p>
            
            <div className="card-grid">
              {shownUsers.map((student) => (
                <Card
                key={student.id}
                id={student.id}
                variant="browse"
                firstName={student.firstName}
                lastName={student.lastName}
                major={student.major}
                graduationYear={student.graduationYear}
                profilePicture={student.profilePicture}
                topArtists={student.topArtists}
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
  const [matchedIDs, setMatchedIDs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  /*const [myUser, setMyUser] = useState(fallbackStudents[0]);*/
  const [myUser, setMyUser] = useState(null);
  const { isLoggedIn } = useContext(AuthContext);


  const { pathname } = useLocation(); // current path, e.g. "/login"
  const hideNavBar = pathname === "/login" || pathname === "/signup" || pathname === "/" || pathname === "/checkemail";

  // effects
  useEffect(() => {
    console.log("savedIDS updated:", savedIDs);
  }, [savedIDs]);


  //call async fetch function inside useEffect
  useEffect(() => {
    // listen for login changes; session = current login info, or null if logged out
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      console.log(event, session)
      setTimeout(async() => { //wait a tick so supabase calls don't freeze
        if (session){
          setIsLoading(true); //show loaidng screen
          setMyUser(await getMyUser()); //get user data
          setSavedIDs(await getSaves()); //get saved users
          setMatchedIDs(await getMatches()); //get matched users
          loadAllUsers(); // fetch users (it turns loading off)
        } 
        else {
          setStudents([]); // logged out: clear users
          setMyUser(null); //clear user's data
          setSavedIDs([]); // clear saved users
          setMatchedIDs([]); // clear matched users
          setIsLoading(false); //hides loading screen
        }
      }, 0);
    });
    return () => data.subscription.unsubscribe(); //stop listneing when App is removed
  }, []);

  async function loadAllUsers(){
    const users = await getAllUsers(); //waits for promise to resolve
    console.log("users from API:", users);
    setStudents(users); //saves the array of users to the students state variable
    setIsLoading(false); //hides loading screen
  }

  // function to toggle the saved state of a student ID (heart button)
  async function toggleSave(id){
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session){
      alert("Please log in to save profiles.");
      return null; // logged out, so cannot save user
    }

    // if the ID is already saved, remove it from database and savedIDs array.
    if (savedIDs.includes(id)){  
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/saves/${id}`, {
          method: "DELETE",
          headers: {Authorization: `Bearer ${session.access_token}`}, //send the token so the API knows you're logged in
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
        }
        setSavedIDs(savedIDs.filter((savedId) => savedId !== id)); 
      } catch (error) {
          console.error("Failed to unsave user:", error);
      }

    // if the ID is not already saved, add it to the database and savedIDs array.
  } else {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/saves/${id}`, {
          method: "POST",
          headers: {Authorization: `Bearer ${session.access_token}`},
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        setSavedIDs([...savedIDs, id]);
    } catch (error) {
        console.error("Failed to save user:", error);
      }  
    }
  }

  async function getSaves(){
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session) return []; // logged out, so cannot save user
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/saves`, {
        method: "GET",
        headers: {Authorization: `Bearer ${session.access_token}`}, //send the token so the API knows you're logged in
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
      }
      const saves = await response.json();
      return saves; 
    }  
    catch (error) {
      console.error("Failed to fetch saved users:", error);
      return [];
    }
  }

  async function getMatches(){
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session) return []; // logged out, so cannot save user
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/matches`, {
        method: "GET",
        headers: {Authorization: `Bearer ${session.access_token}`}, //send the token so the API knows you're logged in
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
      }
      const matches = await response.json();
      return matches; 
    }  
    catch (error) {
      console.error("Failed to fetch matches:", error);
      return [];
    }
  }

  async function getMyUser(){
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session) return null; // logged out, so cannot access use rdata
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/myuser`, {
        method: "GET",
        headers: {Authorization: `Bearer ${session.access_token}`}, //send the token so the API knows you're logged in
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
      }
      const myUser = await response.json();
      return myUser; 
    }  
    catch (error) {
      console.error("Failed to fetch your profile:", error);
      return null;
    }
  }


    

  // grabs users from the database and sets them to the students state variable
async function getAllUsers(){
  try {
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session) return []; // logged out, so no users to show

    //pause until the server answers and sends back the data
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/profiles`, {
      headers: {Authorization: `Bearer ${session.access_token}`}, //send the token so the API knows you're logged in
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
    }

    //pause until the browser unpacks that data into a JS array of objects
    const users = await response.json();
    return users;  

  } catch (error) {
    console.error("Failed to fetch users:", error); //runs if wi-fi fails or if we threw an error above
    return [];
  }
}

async function getUserById(id){
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {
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
      const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
      if (!session) return null; // logged out, so return nothing (no user object)

      /*send data to an API*/
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}`}, /*tells the API the body (data) is JSON*/
        body: JSON.stringify(userData), /*turns your object into the JSON text that goes over the network*/
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
      }

      const newUser = await response.json();
      return newUser;  

  } catch(error){
      console.error("Failed to create user", error); 
      return null;
  }
}

async function updateUser(id, userData){
  try {
    const {data: {session}} = await supabase.auth.getSession(); // read the current login (null if logged out)
    if (!session) return null; // logged out, so return nothing (no user object)
      
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}`},
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); 
    }

    const updatedUser = await response.json();
    return updatedUser;  

  } catch(error){
      console.error(`Failed to update user ${userData.id}:`, error); 
      return null;
    }
}


async function deleteUser(id){
  try {
    const {data: {session}} = await supabase.auth.getSession();
    if (!session) return false; // logged out, so cannot delete profile

    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}`},
    }); 
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`); //catches server errors
    }
    return true;  
  } catch (error) {
    console.error(`Failed to delete user ${id}:`, error); 
    return false;
  }
}




if (isLoading) {
  return <LoadingScreen />;
}

  return (
    <>
     {/* Navigation */}
     {!hideNavBar && <NavBar />}
     

    <div className="page-content">
    {/* Routes */}
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/checkemail" element={<CheckEmail />} />

      <Route path="/login" element={<LogIn/>} />

      <Route path="/signup" element={<SignUp/>} />


      <Route path="/profileView/:id" element={
        <ProtectedRoute>
          <ProfileView 
            savedIDs={savedIDs}
            matchedIDs={matchedIDs}
            toggleSave={toggleSave}
            students={students}
            isLoading={isLoading}
            myUser={myUser}
          />
        </ProtectedRoute>
          } 
        />
      <Route path="/browse" element={
        <ProtectedRoute>
          <Browse 
            savedIDs={savedIDs}
            students={students}
            toggleSave={toggleSave} 
            myUser={myUser}
          />
        </ProtectedRoute>
        } 
      />

      <Route path="/saved" element={
        <ProtectedRoute>
          <Saved 
            students={students}
            savedIDs={savedIDs}
            matchedIDs={matchedIDs}
            toggleSave={toggleSave} 
          />
        </ProtectedRoute>
        } 
      />

      <Route path="/myprofile" element={
        <ProtectedRoute>
          <MyProfile
            myUser={myUser}
            setMyUser={setMyUser}
            createUser={createUser} 
            updateUser={updateUser}
            deleteUser={deleteUser}
          />
        </ProtectedRoute>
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
