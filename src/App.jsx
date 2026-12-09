import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import axios from "axios";

import Home from "./pages/Home";
import Generate from "./pages/Generate.jsx";
import AllComponents from "./pages/AllComponents.jsx";
import MyComponents from "./pages/MyComponents.jsx";
import Pricing from "./pages/Pricing.jsx";
import AISettings from "./pages/AISettings.jsx";
import NotFound from "./pages/NotFound.jsx";

import { setAllComponents, setAllUsers, setUserData } from "./redux/userSlice";

import { useDispatch, useSelector } from "react-redux";

export const ServerUrl = "https://react-library-backend-8g95.onrender.com";
// export const ServerUrl = "http://localhost:8000";

function App() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const [authChecked, setAuthChecked] = useState(false);

  // Check logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${ServerUrl}/api/user/currentuser`, {
          withCredentials: true,
        });

        dispatch(setUserData(res.data));
      } catch (error) {
        console.log("User authentication:", error.message);
        dispatch(setUserData(null));
      } finally {
        setAuthChecked(true);
      }
    };

    fetchUser();
  }, [dispatch]);

  // Fetch users and components
  useEffect(() => {
    if (!userData) return;

    const fetchAllUsers = async () => {
      try {
        const userRes = await axios.get(`${ServerUrl}/api/user/all-users`, {
          withCredentials: true,
        });

        dispatch(setAllUsers(userRes.data));
      } catch (error) {
        console.log("Fetch users error:", error.message);
        dispatch(setAllUsers([]));
      }
    };

    const fetchAllComponents = async () => {
      try {
        const componentsRes = await axios.get(
          `${ServerUrl}/api/component/all-components`,
          {
            withCredentials: true,
          },
        );

        dispatch(setAllComponents(componentsRes.data));
      } catch (error) {
        console.log("Fetch components error:", error.message);
        dispatch(setAllComponents([]));
      }
    };

    fetchAllUsers();
    fetchAllComponents();
  }, [userData, dispatch]);

  return (
    <>
      {!authChecked && (
        <div className="fixed top-0 left-0 w-full h-2 bg-[#197b86] animate-pulse z-50" />
      )}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/generate" element={<Generate />} />

        <Route path="/ai-settings" element={<AISettings />} />

        <Route path="/component" element={<AllComponents />} />

        <Route path="/my-components" element={<MyComponents />} />

        <Route path="*" element={<NotFound />} />

        {/* <Route path="/admin" element={<AdminDashboard />} /> */}

        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </>
  );
}

export default App;
