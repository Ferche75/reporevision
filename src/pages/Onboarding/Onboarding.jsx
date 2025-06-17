// Onboarding.js
import { Routes, Route } from 'react-router-dom';
import Intro from './Intro';
import Signup from './Signup';
import Verify from './Verify';
import Store from './Store';
import Summary from './Summary';

export default function Onboarding() {
  return (
    <Routes>
      <Route path="" element={<Intro />} />
      <Route path="signup" element={<Signup />} />
      <Route path="verify" element={<Verify />} />
      <Route path="store" element={<Store />} />
      <Route path="summary" element={<Summary />} />
    </Routes>
  );
}
