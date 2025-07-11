import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import RegisterPage from "./RegisterPage";
import LoginPage from "./LoginPage";
import MyProfilePage from "./MyProfilePage";
import MyConnections from "./MyConnections";
import RecommendationPage from "./RecommendationPage";
import UserPage from "./UserPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/me" element={<MyProfilePage />} />
        <Route path="/connections" element={<MyConnections />} />
        <Route path="/recommendations" element={<RecommendationPage />} />
        <Route path="/user/:id" element={<UserPage />} />
      </Routes>
    </Router>
  );
}

export default App;
