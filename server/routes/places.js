// const express = require('express');
// const router = express.Router();
// const Place = require('../models/Place'); // <-- ensure correct path

// // Route: /api/places/:state
// router.get('/:state', async (req, res) => {
//   try {
//     const stateParam = req.params.state.replace(/-/g, ' ').toLowerCase();
//     console.log('➡️ Requested State:', stateParam);

//     const places = await Place.find({
//       state: { $regex: new RegExp(`^${stateParam}$`, 'i') }
//     });

//     console.log('📦 Matched Places:', places);

//     const placesByCategory = {};
//     places.forEach((place) => {
//       const category = place.category;
//       if (!placesByCategory[category]) {
//         placesByCategory[category] = [];
//       }
//       placesByCategory[category].push(place);
//     });

//     res.json(placesByCategory);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Place = require('../models/Place');

// Route: /api/places/:state
router.get('/:state', async (req, res) => {
  try {
    const stateParam = req.params.state.replace(/-/g, ' ').toLowerCase();
    console.log('➡️ Requested State:', stateParam);

    const places = await Place.find({
      state: { $regex: new RegExp(`^${stateParam}$`, 'i') }
    });

    const placesByCategory = {};
    places.forEach((place) => {
      const category = place.category;
      if (!placesByCategory[category]) {
        placesByCategory[category] = [];
      }
      placesByCategory[category].push(place);
    });

    res.json(placesByCategory);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ Route to get a single place by ID
router.get('/place/:id', async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ error: 'Place not found' });
    }
    res.json(place);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
