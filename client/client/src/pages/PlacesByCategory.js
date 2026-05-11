// import { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';

// function PlacesByCategory() {
//   const { stateSlug } = useParams();
//   const [placesByCategory, setPlacesByCategory] = useState(null); // null initially
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function fetchPlaces() {
//       try {
//         const res = await axios.get(`/api/places/${stateSlug}`);
//         setPlacesByCategory(res.data);
//       } catch (err) {
//         console.error(err);
//         setPlacesByCategory({});
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchPlaces();
//   }, [stateSlug]);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Tourist Places in {stateSlug.replace(/-/g, ' ')}</h2>

//       {placesByCategory && Object.keys(placesByCategory).length > 0 ? (
//         Object.keys(placesByCategory).map((category) => (
//           <div key={category}>
//             <h3>{category}</h3>
//             <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
//               {placesByCategory[category].map((place) => (
//                 <div key={place._id} style={{ border: '1px solid #ccc', padding: '10px', width: '250px' }}>
//                <img src={`http://localhost:5000/uploads/${place.images[0]}`} 
//                 style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
//                 />


//                   <h4>{place.name}</h4>
//                   <p>{place.district}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))
//       ) : (
//         <p>No tourist places found for this state.</p>
//       )}
//     </div>
//   );
// }

// export default PlacesByCategory;
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './PlacesByCategory.css';
import { useNavigate } from 'react-router-dom';

function PlacesByCategory() {
  const { stateSlug } = useParams();
  const [placesByCategory, setPlacesByCategory] = useState(null);
  const [filteredCategory, setFilteredCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPlaces() {
      try {
        const res = await axios.get(`/api/places/${stateSlug}`);
        setPlacesByCategory(res.data);
      } catch (err) {
        console.error(err);
        setPlacesByCategory({});
      } finally {
        setLoading(false);
      }
    }
    fetchPlaces();
  }, [stateSlug]);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  if (loading) return <p className="loading">Loading...</p>;

  const allCategories = ['All', ...Object.keys(placesByCategory)];

  return (
    <div className="category-page">
      <div className="hero">
        <h1>Explore {stateSlug.replace(/-/g, ' ').toUpperCase()}</h1>
        <p>Discover tourist places by category</p>
        <div className="top-controls">
          <select
            value={filteredCategory}
            onChange={(e) => setFilteredCategory(e.target.value)}
            className="dropdown"
          >
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button className="toggle-btn" onClick={handleThemeToggle}>
            {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </div>

      {placesByCategory &&
        Object.keys(placesByCategory)
          .filter((cat) => filteredCategory === 'All' || cat === filteredCategory)
          .map((category) => (
            <div key={category} className="category-section">
              <h2>{category}</h2>
              <div className="places-grid">
                {placesByCategory[category].map((place) => (
                  <div key={place._id} className="place-card">
                    <img
                      src={
                        place.images[0].startsWith('http')
                          ? place.images[0]
                          : `http://localhost:5000/uploads/${place.images[0]}`
                      }
                      alt={place.name}
                      className="place-img"
                      loading="lazy"
                    />
                    <div className="place-info">
                      <h3>{place.name}</h3>
                      <p>{place.district}</p>
                       <button className="view-more-btn"
                         onClick={() => navigate(`/place/${place._id}`)}
                        >
                        View More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
    </div>
  );
}

export default PlacesByCategory;
