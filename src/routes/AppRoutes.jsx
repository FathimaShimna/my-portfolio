
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Projects from '../pages/Projects/Projects';
import ProjectDetails from '../pages/Projects/ProjectDetails';
import Skills from '../pages/Skills/Skills';
import Education from '../pages/Education/Education';
import Resume from '../pages/Resume/Resume';
import Contact from '../pages/Contact/Contact';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ fontSize: '60px', color: '#a78bfa' }}>404</h1>
      <p style={{ color: '#aaa8bd', margin: '20px 0' }}>
        Oops! Page not found.
      </p>
      <a href="/" style={{ color: '#a78bfa' }}>
        Back to Home
      </a>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/education" element={<Education />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
