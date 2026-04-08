import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import WhoisLookup from './tools/WhoisLookup';
import SpeedTest from './tools/SpeedTest';
import RedirectChecker from './tools/RedirectChecker';
import ScreenshotPreview from './tools/ScreenshotPreview';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/whois" element={<WhoisLookup />} />
          <Route path="/speed-test" element={<SpeedTest />} />
          <Route path="/redirect" element={<RedirectChecker />} />
          <Route path="/screenshot" element={<ScreenshotPreview />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
