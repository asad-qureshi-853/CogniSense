import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import DashBoard from './Dashboard';
import './App.css';
import About from './About';
import Protected from './Protected';
import Contact from './ContactForm';
import Create from './CreateScreen';
import Sidebar from './component/sidebar';
import Project from './Project';
import FAQ from './FAQ';
import Form from './formsComponent/Form';
import ProjectDetail from './ProjectDetail';
import TestContact from './checkmail';
import Training from './Training';  // Import the Training component
import Testing from './Testing';    // Import the Testing component

function App() {
  const [userId, setUserId] = useState(null);

  return (
    <BrowserRouter>
      <Sidebar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/" element={<Protected />}>
          <Route path="/dashboard" element={<DashBoard setUserId={setUserId} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Faqs" element={<FAQ />} />
          <Route path="/createScreen" element={<Create userId={userId} />} />
          <Route path="/createForm" element={<Form />} />
          <Route path="/project" element={<Project />} />
          <Route path="/projectdetail/:id" element={<ProjectDetail />} />
          <Route path="/training" element={<Training />} />  {/* Add Training route */}
          <Route path="/testing" element={<Testing />} />    {/* Add Testing route */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
