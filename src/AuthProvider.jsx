import { useState, useEffect } from 'react'
import { AuthContext } from "./AuthContext";
import { supabase } from "./supabase";

// Keeps track of who's logged in and shares user, isLoggedIn, login and logout with the whole app through AuthContext
//(holds the data that will be broadcast by AuthContext )
export function AuthProvider ({ children }){
    const [user, setUser] = useState(undefined); // undefined = checking, null = logged out

    useEffect(() => {
        // listen for login changes; session = current login info, or null if logged out
        const { data } = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null) /*your login account/info -> safely check if session exists and get its user; if it's undefined or null (session does not exist), fall back to null*/ 
        
        });
        return () => data.subscription.unsubscribe(); //stop listneing when App is removed
    }, []);

    const isLoggedIn = Boolean(user);
    /*creates a funciton called "login" (sends the email and password to supabase, waits for the reply, and hands back the raw response object ({ data, error })*/
    const login = async (email, password ) => await supabase.auth.signInWithPassword({email, password});
    /*craete logout function*/
    const logout = async () => await supabase.auth.signOut();

    /* broadcasts authentication data and functions (user, isLoggedIn, login, logout) to every component in your app*/
    /*<AuthContext.Provider ...>: acts like a Wi-Fi router for your app's login state. Any component wrapped inside it can tune in and grab the auth info.*/
    return (
        <AuthContext.Provider value={{user, isLoggedIn, login, logout}}> {/*singnal being brodcast -> anything in App cna use them*/}
            {children} {/*children = rest of app, which sits inside the AuthContext wrapper */}
        </AuthContext.Provider>
    );
}