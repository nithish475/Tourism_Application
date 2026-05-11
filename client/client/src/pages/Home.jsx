// function Home() {
//   return (
//     <div>
//       <h1>Welcome to the Tourism Platform!</h1>
//       <p>Here you’ll see all 28 Indian states after login.</p>
//     </div>
//   );
// }

// export default Home;
import './Home.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const states = [
  { name: 'Andhra Pradesh', image: '/images/states/andhra.jpg' },
  { name: 'Arunachal Pradesh', image: '/images/states/arunachal.png' },
  { name: 'Assam', image: '/images/states/assam.jpg' },
  { name: 'Bihar', image: '/images/states/bihar.jpg' },
  { name: 'Chhattisgarh', image: '/images/states/chattisgarh.jpg' },
  { name: 'Goa', image: '/images/states/goa.jpg' },
  { name: 'Gujarat', image: '/images/states/gujarat.jpg' },
  { name: 'Haryana', image: '/images/states/haryana.jpg' },
  { name: 'Himachal Pradesh', image: '/images/states/himachal.jpg' },
  { name: 'Jharkhand', image: '/images/states/jhar.jpg' },
  { name: 'Karnataka', image: '/images/states/karnataka.jpg' },
  { name: 'Kerala', image: '/images/states/kerala.jpg' },
  { name: 'Madhya Pradesh', image: '/images/states/madya.jpg' },
  { name: 'Maharashtra', image: '/images/states/maha.jpg' },
  { name: 'Manipur', image: '/images/states/mani.jpg' },
  { name: 'Meghalaya', image: '/images/states/megha.jpg' },
  { name: 'Mizoram', image: '/images/states/mizo.jpg' },
  { name: 'Nagaland', image: '/images/states/naga.jpg' },
  { name: 'Odisha', image: '/images/states/odissa.jpg' },
  { name: 'Punjab', image: '/images/states/panjab.jpg' },
  { name: 'Rajasthan', image: '/images/states/rajasthan.jpg' },
  { name: 'Sikkim', image: '/images/states/sikkim.jpg' },
  { name: 'Tamil Nadu', image: '/images/states/tamin.png' },
  { name: 'Telangana', image: '/images/states/telangana.jpg' },
  { name: 'Tripura', image: '/images/states/tripura.jpg' },
  { name: 'Uttar Pradesh', image: '/images/states/up.jpg' },
  { name: 'Uttarakhand', image: '/images/states/uttarkhand.jpg' },
  { name: 'West Bengal', image: '/images/states/bengal.jpg' },
];

// function Home() {
//   const navigate = useNavigate();
//   const [search, setSearch] = useState('');

//   const handleStateClick = (stateName) => {
//     navigate(`/states/${stateName.toLowerCase().replace(/\s+/g, '-')}`);
//   };

//   const filteredStates = states.filter(state =>
//     state.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="home-container">
//       <header className="home-header">
//         <h1>Incredible India Tourism</h1>
//         <p>Explore the beauty, heritage, and culture of India</p>
        
//         {/* ✅ SEARCH BAR */}
//         <input
//           type="text"
//           className="search-bar"
//           placeholder="Search for a state..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </header>

//       <section className="states-section">
//         <h2 className="section-title">Explore Indian States</h2>
//         <p className="section-subtitle">Click on a state to discover popular destinations, cultural events, and places to stay</p>
//         <div className="state-grid">
//           {filteredStates.length > 0 ? (
//             // filteredStates.map((state, index) => (
//             //   <div key={index} className="state-card" onClick={() => handleStateClick(state.name)}>
//             //     <img src={state.image} alt={state.name} />
//             //     <h3>{state.name}</h3>
//             //   </div>
//             // ))
//             filteredStates.map((state, index) => (
//   <div
//     key={index}
//     className="state-card"
//     style={{ animationDelay: `${index * 0.15}s` }}
//     onClick={() => handleStateClick(state.name)}
//   >
//     <img src={state.image} alt={state.name} />
//     <h3>{state.name}</h3>
//   </div>
// ))

//           ) : (
//             <p className="no-results">No states match your search.</p>
//           )}
//         </div>
//       </section>

//      <footer className="home-footer">
//   <p>
//     © 2025 <strong>Incredible India</strong> | Designed with 
//     <span className="footer-heart"> ❤️ </span>
//     for explorers
//   </p>
//   <div className="footer-links">
//     <a href="#privacy">Privacy</a> | 
//     <a href="#terms">Terms</a> | 
//     <a href="#contact">Contact</a>
//   </div>
// </footer>

//     </div>
//   );
// }

// export default Home;
function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleStateClick = (stateName) => {
    navigate(`/states/${stateName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const filteredStates = states.filter(state =>
    state.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      {/* ✅ NAVBAR */}
      <Navbar />

      <header className="home-header">
        <h1>Incredible India Tourism</h1>
        <p>Explore the beauty, heritage, and culture of India</p>

        <input
          type="text"
          className="search-bar"
          placeholder="Search for a state..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <section className="states-section">
        <h2 className="section-title">Explore Indian States</h2>
        <p className="section-subtitle">Click on a state to discover popular destinations, cultural events, and places to stay</p>

        <div className="state-grid">
          {filteredStates.length > 0 ? (
            filteredStates.map((state, index) => (
              <div
                key={index}
                className="state-card"
                style={{ animationDelay: `${index * 0.15}s` }}
                onClick={() => handleStateClick(state.name)}
              >
                <img src={state.image} alt={state.name} />
                <h3>{state.name}</h3>
              </div>
            ))
          ) : (
            <p className="no-results">No states match your search.</p>
          )}
        </div>
      </section>

      <footer className="home-footer">
        <p>
          © 2025 <strong>Incredible India</strong> | Designed with 
          <span className="footer-heart"> ❤️ </span>
          for explorers
        </p>
        <div className="footer-links">
          <a href="#privacy">Privacy</a> | 
          <a href="#terms">Terms</a> | 
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default Home;