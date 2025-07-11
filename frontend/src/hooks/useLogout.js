import { useNavigate } from "react-router-dom";

export function useLogout() {
  const navigate = useNavigate();

  const logout = (redirectTo = "/login", message = null) => {
    // Clear all authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();

    // Navigate to specified page with optional message
    const navigationOptions = { replace: true };
    if (message) {
      navigationOptions.state = { message };
    }
    
    navigate(redirectTo, navigationOptions);
  };

  return { logout };
}
