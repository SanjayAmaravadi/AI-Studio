import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import ChatPage from "./pages/ChatPage";
import ImagePage from "./pages/ImagePage";
import RecipePage from "./pages/RecipePage";
import "./App.css";
import Sidebar from "./components/layout/SideBar";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/images" element={<ImagePage />} />
            <Route path="/recipes" element={<RecipePage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;