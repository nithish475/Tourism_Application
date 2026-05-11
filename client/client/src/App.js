import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
//import StateTourismPage from './pages/StateTourismPage';
import PlacesByCategory from './pages/PlacesByCategory';

import PlaceDetails from './pages/PlaceDetails';




import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home'; // You can create this page or leave placeholder


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/states/:stateSlug" element={<PlacesByCategory />} />
          <Route path="/place/:id" element={<PlaceDetails />} />

         
          
         
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

