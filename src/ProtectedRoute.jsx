import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

/*keep logged-out users off certain pages/screens by redirecting them to /login (the data is protected by requireLogin in the API)*/
export function ProtectedRoute ({children}){
    const { user } = useContext(AuthContext); /*any child component that needs the auth state, consume/unpack the context*/
    if (user === undefined) return null; // still checking, don't redirect yet
    if (!user){ //if user does not exist (not logged in), redirect to login page.
        return <Navigate to="/login" replace/>;
    }
    return children; //else, return the page they asked for
}
