// App.jsx

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import PolicyPage from "./components/PolicyPage";
import CreatePolicy from "./components/CreatePolicy";
import UserRoleHome from "./components/UserRoleHome";
import CreateUser from "./components/CreateUser";
import CreateGroupPage from "./components/CreateGroupPage";
import CreateGroupUsers from "./components/CreateGroupUsers";
import UserDetails from "./components/UserDetails";
import GroupDetails from "./components/GroupDetails";

import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Header />

        <div className="app-body">
          <Sidebar />

          <main className="main-container">
            <Routes>
              <Route
                path="/"
                element={<CreatePolicy />}
              />

              <Route
                path="/create-policy"
                element={<PolicyPage />}
              />
              <Route
                path="/UsersRoles"
                element={<UserRoleHome />}
              />
              <Route
                path="/create-user"
                element={<CreateUser />}
              />
              <Route
                path="/Usergroups"
                element={<CreateGroupPage />} 
              />
              <Route
                path="/Usergroupscreate"
                element={<CreateGroupUsers />} 
              />
               <Route path="/user-details" element={<UserDetails/>} />
               <Route
  path="/group-details"
  element={<GroupDetails />}
/>
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}