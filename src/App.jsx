import { BrowserRouter, Routes, Route }from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Bugs from "./pages/Bugs";
import CreateBug from "./pages/CreateBug";
import Details from "./pages/Details";
import Sidebar from "./components/Sidebar";
import Projects from "./pages/Projects";
import Reports from "./pages/Reports";
import Mybug from "./pages/Mybug";
import Users from "./pages/Users";
import Settings from "./pages/Settings";



function App() {
  return (
    <BrowserRouter>
      <Routes element={<DashboardLayout />}>
        {/* <Route path="/" element={<Login />} /> */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bugs" element={<Bugs />} />
        <Route path="/dashboard/bugs/create" element={<CreateBug />} />
        <Route path="/bugs/:id" element={<Details />} />
         <Route path="/" element={<Sidebar />} />
         <Route path="/projects" element={<Projects />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/mybugs" element={<Mybug />} />
          <Route path="/users" element={<Users/>}/>
          <Route path="/settings" element={<Settings/>}/>
       
          


           
      </Routes>
    </BrowserRouter>



  );
}

export default App;