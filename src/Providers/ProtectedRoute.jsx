import { Navigate } from "react-router-dom";
import { useUser } from "./UserProvider";

const ProtectedRoute = ({ children }) => {

const { user } = useUser();
    
console.log("user",user)
  if (user.role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  return children; // Render the protected content if the user is authenticated
};

export default ProtectedRoute;