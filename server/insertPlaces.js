const mongoose = require('mongoose');
require('dotenv').config();

const Place = require('./models/Place'); // Make sure this path is correct

const places = [
  // ✅ WATERFALLS (10)
  {
    name: "Sri Venkateswara Temple", district: "Tirupati", category: "Temples", state: "andhra pradesh",
    images: ["thirupathi.png"]
  },
  {
    name: "Srikalahasti Temple", district: "Tirupati", category: "Temples", state: "andhra pradesh",
    images: ["Srikalahasti-Temple.jpg"]
  },
  {
    name: "Simhachalam Temple", district: "Visakhapatnam", category: "Temples", state: "andhra pradesh",
    images: ["simhachalam-Temple.jpg"]
  },
  {
    name: "Kanaka Durga Temple", district: "Vijayawada", category: "Temples", state: "andhra pradesh",
    images: ["Kanaka-Durga.jpg"]
  },
  {
    name: "Lepakshi Temple", district: "Anantapur", category: "Temples", state: "andhra pradesh",
    images: ["lepakshi.jpg"]
  },
  {
    name: "Veerabhadra Temple", district: "Lepakshi", category: "Temples", state: "andhra pradesh",
    images: ["veerabadra.jpeg"]
  },
  {
    name: "Ahobilam Temple", district: "Nandyal", category: "Temples", state: "andhra pradesh",
    images: ["ahobilam.jpg"]
  },
  {
    name: "Mahanandi Temple", district: "Kurnool", category: "Temples", state: "andhra pradesh",
    images: ["mahanadhi.jpg"]
  },
  {
    name: "Amaravati Temple", district: "Guntur", category: "Temples", state: "andhra pradesh",
    images: ["amaravathi.jpg"]
  },
  {
    name: "Srisailam Temple", district: "Kurnool", category: "Temples", state: "andhra pradesh",
    images: ["srisailam.jpg"]
  },

  {
    name: "Talakona Waterfalls", district: "Tirupati", category: "Waterfalls", state: "andhra pradesh",
    images: ["Talakona-waterfalls.jpg"]
  },
  {
    name: "Ethipothala Falls", district: "Guntur", category: "Waterfalls", state: "andhra pradesh",
    images: ["ethipothala.jpg"]
  },
  {
    name: "Katiki Waterfalls", district: "Visakhapatnam", category: "Waterfalls", state: "andhra pradesh",
    images: ["katiki-falls.jpg"]
  },
  {
    name: "Rampa Waterfalls", district: "East Godavari", category: "Waterfalls", state: "andhra pradesh",
    images: ["rampa.jpg"]
  },
  {
    name: "Ubbalamadugu Falls", district: "Tirupati", category: "Waterfalls", state: "andhra pradesh",
    images: ["ubbalamadugu.jpg"]
  },
  {
    name: "Kailasakona Waterfalls", district: "Tirupati", category: "Waterfalls", state: "andhra pradesh",
    images: ["kailasakona.jpg"]
  },
  {
    name: "Thatiguda Waterfalls", district: "Alluri Sitharama Raju", category: "Waterfalls", state: "andhra pradesh",
    images: ["thatiguda.jpg"]
  },
  {
    name: "Kaigal Waterfalls", district: "Chittoor", category: "Waterfalls", state: "andhra pradesh",
    images: ["kaiga.jpg"]
  },
  {
    name: "Amruthadara Waterfalls", district: "East Godavari", category: "Waterfalls", state: "andhra pradesh",
    images: ["amruthadara.jpg"]
  },
  {
    name: "Nagalapuram Waterfalls", district: "Chittoor", category: "Waterfalls", state: "andhra pradesh",
    images: ["nagalapuram.jpg"]
  },

  //----------------------------FORTS--------------------------------------------------------//

  {
    name: "Kondapalli Fort", district: "Vijayawada", category: "Forts", state: "andhra pradesh",
    images: ["kondapalli.jpg"]
  },
  {
    name: "Gandikota Fort", district: "Kadapa", category: "Forts", state: "andhra pradesh",
    images: ["gandikota.jpg"]
  },
  {
    name: "Bobilli Fort", district: "Vizianagaram", category: "Forts", state: "andhra pradesh",
    images: ["bobbili.jpg"]
  },
  {
    name: "Udayagiri Fort", district: "Nellore", category: "Forts", state: "andhra pradesh",
    images: ["udayagiri.jpg"]
  },
  {
    name: "Chandragiri Fort", district: "Tirupati", category: "Forts", state: "andhra pradesh",
    images: ["chandragiri.jpg"]
  },
  
  {
    name: "Eluru Fort", district: "Eluru", category: "Forts", state: "andhra pradesh",
    images: ["eluru.jpg"]
  },
  {
    name: "Rayadurg Fort", district: "Anantapur", category: "Forts", state: "andhra pradesh",
    images: ["rayadurgh.jpg"]
  },
  {
    name: "Bellamkonda Fort", district: "Guntur", category: "Forts", state: "andhra pradesh",
    images: ["bellemkonda-fort.jpg"]
  },
  {
    name: "Gooty Fort", district: "Anantapur", category: "Forts", state: "andhra pradesh",
    images: ["gooty-fort.jpg"]
  },
  {
    name: "Kondaveedu Fort", district: "Palnadu", category: "Forts", state: "andhra pradesh",
    images: ["kondaveedu.jpg"]
  },
  
   
  // ---------------- BEACHES (10) ----------------
  {
    name: "RK Beach", district: "Visakhapatnam", category: "Beaches", state: "andhra pradesh",
    images: ["rk.jpg"]
  },
  {
    name: "Rushikonda Beach", district: "Visakhapatnam", category: "Beaches", state: "andhra pradesh",
    images: ["rushikonda.jpg"]
  },
  {
    name: "Bheemili Beach", district: "Visakhapatnam", category: "Beaches", state: "andhra pradesh",
    images: ["bheemli.jpg"]
  },
  {
    name: "Manginapudi Beach", district: "Krishna", category: "Beaches", state: "andhra pradesh",
    images: ["manginapudi.jpg"]
  },
  {
    name: "Mypadu Beach", district: "Nellore", category: "Beaches", state: "andhra pradesh",
    images: ["mypadu.jpg"]
  },
  {
    name: "Kothapatnam Beach", district: "Prakasam", category: "Beaches", state: "andhra pradesh",
    images: ["kothapatnam.jpg"]
  },
  {
    name: "Suryalanka Beach", district: "Bapatla", category: "Beaches", state: "andhra pradesh",
    images: ["suryalanka.jpg"]
  },
  {
    name: "Perupalem Beach", district: "West Godavari", category: "Beaches", state: "andhra pradesh",
    images: ["perupalem.jpg"]
  },
  {
    name: "Baruva Beach", district: "Srikakulam", category: "Beaches", state: "andhra pradesh",
    images: ["baruva.jpg"]
  },
  {
    name: "Vodarevu Beach", district: "Chirala", category: "Beaches", state: "andhra pradesh",
    images: ["vodarevu.jpg"]
  },
 
   { name: 'Indira Gandhi Zoological Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["indira.jpg"] },
  { name: 'Kambalakonda Eco Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["kambalakonda.jpg"] },
  { name: 'Rajiv Gandhi Park', district: 'Vijayawada', category: 'Parks', state: 'andhra pradesh', images: ["rajiv-gandhi-park.jpg"] },
  { name: 'VUDA Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["vuda.jpg"] },
  { name: 'Sivaji Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["sivaji.jpg"] },
  { name: 'Tenneti Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["tenneti.jpg"] },
  { name: 'Raghavaiah Park', district: 'Vijayawada', category: 'Parks', state: 'andhra pradesh', images: ["raghavaiah.jpg"] },
  { name: 'Botanical Gardens', district: 'Kurnool', category: 'Parks', state: 'andhra pradesh', images: ["botanical.jpg"] },
  { name: 'Thotlakonda Park', district: 'Visakhapatnam', category: 'Parks', state: 'andhra pradesh', images: ["thotlakonda.jpg"] },
  { name: 'Children Park', district: 'Kakinada', category: 'Parks', state: 'andhra pradesh', images: ["children.jpg"] },

  // ---------------- HILL STATIONS ----------------
  { name: 'Araku Valley', district: 'Visakhapatnam', category: 'Hill Stations', state: 'andhra pradesh', images: ["araku.jpg"] },
  { name: 'Horsley Hills', district: 'Chittoor', category: 'Hill Stations', state: 'andhra pradesh', images: ["horsley.jpg"] },
  { name: 'Lambasingi', district: 'Visakhapatnam', category: 'Hill Stations', state: 'andhra pradesh', images: ["lambasingi.jpg"] },
  { name: 'Ananthagiri Hills', district: 'Visakhapatnam', category: 'Hill Stations', state: 'andhra pradesh', images: ["ananthagiri.jpg"] },
  { name: 'Nagari Hills', district: 'Chittoor', category: 'Hill Stations', state: 'andhra pradesh', images: ["nagari.jpg"] },
  { name: 'Nallamala Hills', district: 'Kurnool', category: 'Hill Stations', state: 'andhra pradesh', images: ["nallamala.png"] },
  { name: 'Papikondalu', district: 'East Godavari', category: 'Hill Stations', state: 'andhra pradesh', images: ["papikondalu.jpg"] },
  { name: 'Galikonda', district: 'Araku', category: 'Hill Stations', state: 'andhra pradesh', images: ["galikonda.jpg"] },
  { name: 'Maredumilli', district: 'East Godavari', category: 'Hill Stations', state: 'andhra pradesh', images: ["maredumalli.jpg"] },
  { name: 'Srisailam Hills', district: 'Kurnool', category: 'Hill Stations', state: 'andhra pradesh', images: ["srisailam-hills.jpg"] },

  // ---------------- WILDLIFE ----------------
  { name: 'Nagarjunsagar-Srisailam Tiger Reserve', district: 'Kurnool', category: 'Wildlife', state: 'andhra pradesh', images: ["nag-srisailam.jpg"] },
  { name: 'Sri Venkateswara Wildlife Sanctuary', district: 'Tirupati', category: 'Wildlife', state: 'andhra pradesh', images: ["sri-venkateshwara.jpg"] },
  { name: 'Kambalakonda Wildlife Sanctuary', district: 'Visakhapatnam', category: 'Wildlife', state: 'andhra pradesh', images: ["kambalakonda-park.jpg"] },
  { name: 'Rollapadu Wildlife Sanctuary', district: 'Kurnool', category: 'Wildlife', state: 'andhra pradesh', images: ["rollapadu.jpg"] },
  { name: 'Coringa Wildlife Sanctuary', district: 'Kakinada', category: 'Wildlife', state: 'andhra pradesh', images: ['coringa.jpg'] },
  { name: 'Papikonda National Park', district: 'East Godavari', category: 'Wildlife', state: 'andhra pradesh', images: ["papikonda.jpg"] },
  { name: 'Gundla Brahmeswaram Sanctuary', district: 'Prakasam', category: 'Wildlife', state: 'andhra pradesh', images: ["gundla.jpg"] },
  { name: 'Krishna Wildlife Sanctuary', district: 'Machilipatnam', category: 'Wildlife', state: 'andhra pradesh', images: ["krishna-wildlife.jpg"] },
  { name: 'Sri Lankamalleswara Sanctuary', district: 'Kadapa', category: 'Wildlife', state: 'andhra pradesh', images: ["lanka.jpg"] },
  { name: 'Telineelapuram Bird Sanctuary', district: 'Srikakulam', category: 'Wildlife', state: 'andhra pradesh', images: ["telineelapuram.jpg"] },
];

  // ✅ You can now add similar 10 places for:
  // Hill Stations
  // Wildlife

  // Just follow the same structure above


mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    await Place.deleteMany({ state: 'andhra pradesh' }); // Optional: clear AP data
    await Place.insertMany(places);

    console.log("🎉 Places inserted successfully!");
    mongoose.disconnect();
  })
  .catch(err => console.error("❌ Error:", err));
