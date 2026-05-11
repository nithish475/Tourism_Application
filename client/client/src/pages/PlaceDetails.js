import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './PlaceDetails.css'; // Optional: for styling

function PlaceDetails() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlace() {
      try {
        const res = await axios.get(`/api/places/place/${id}`);
        setPlace(res.data);
      } catch (err) {
        console.error('Failed to load place details', err);
      } finally {
        setLoading(false);
      }
    }
    fetchPlace();
  }, [id]);

  if (loading) return <p>Loading place details...</p>;
  if (!place) return <p>Place not found.</p>;

  return (
    <div className="place-details-container">
      <h1>{place.name}</h1>
      <p><strong>District:</strong> {place.district}</p>
      <p><strong>Category:</strong> {place.category}</p>
      <p><strong>Best Time to Visit:</strong> {place.bestTimeToVisit}</p>
      <p>{place.description}</p>

      <div className="gallery">
        {place.images.map((img, idx) => (
          <img 
            key={idx} 
            src={img.startsWith('http') ? img : `http://localhost:5000/uploads/${img}`} 
            alt={place.name}
          />
        ))}
      </div>
    </div>
  );
}

export default PlaceDetails;
