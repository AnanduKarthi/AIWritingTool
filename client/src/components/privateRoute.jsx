import { usePrivy } from "@privy-io/react-auth";
import { useNavigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = usePrivy();
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) {
    return navigate("/login");
  }

  return children;
};

export default PrivateRoute;
