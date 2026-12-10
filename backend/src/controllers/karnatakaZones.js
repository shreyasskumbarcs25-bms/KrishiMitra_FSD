// Districts can span more than one NARP agro-climatic zone. Coverage is
// transcribed from Karnataka's Land Resources Inventory portal ACZ table.
// The project district catalog uses "Bengaluru South" for the Bengaluru/Ramanagara
// southern area; zone assignment is a district-level guide, not a taluk-level map.
export const KARNATAKA_ACZ_SOURCE = 'https://sujala3lri.karnataka.gov.in/MenuItem.aspx?type=acz';

const karnatakaZones = {
  Bagalkote: ['Northern Dry Zone'],
  Ballari: ['Northern Dry Zone'],
  Belagavi: ['Northern Dry Zone', 'Northern Transition Zone', 'Hilly Zone'],
  'Bengaluru Rural': ['Eastern Dry Zone'],
  'Bengaluru South': ['Eastern Dry Zone'],
  'Bengaluru Urban': ['Eastern Dry Zone'],
  Bidar: ['North Eastern Transition Zone'],
  Chamarajanagar: ['Southern Dry Zone'],
  Chikkaballapura: ['Eastern Dry Zone'],
  Chikkamagaluru: ['Central Dry Zone', 'Southern Transition Zone', 'Hilly Zone'],
  Chitradurga: ['Central Dry Zone'],
  'Dakshina Kannada': ['Coastal Zone'],
  Davanagere: ['Northern Dry Zone', 'Central Dry Zone', 'Southern Transition Zone'],
  Dharwad: ['Northern Dry Zone', 'Northern Transition Zone', 'Hilly Zone'],
  Gadag: ['Northern Dry Zone', 'Northern Transition Zone'],
  Hassan: ['Central Dry Zone', 'Southern Dry Zone', 'Southern Transition Zone', 'Hilly Zone'],
  Haveri: ['Northern Transition Zone', 'Hilly Zone'],
  Kalaburagi: ['North Eastern Transition Zone', 'North Eastern Dry Zone'],
  Kodagu: ['Hilly Zone'],
  Kolar: ['Eastern Dry Zone'],
  Koppal: ['Northern Dry Zone'],
  Mandya: ['Southern Dry Zone'],
  Mysuru: ['Southern Dry Zone', 'Southern Transition Zone', 'Hilly Zone'],
  Raichur: ['North Eastern Dry Zone', 'Northern Dry Zone'],
  Shivamogga: ['Southern Transition Zone', 'Hilly Zone'],
  Tumakuru: ['Central Dry Zone', 'Eastern Dry Zone', 'Southern Dry Zone'],
  Udupi: ['Coastal Zone'],
  'Uttara Kannada': ['Hilly Zone', 'Coastal Zone'],
  Vijayanagara: ['Northern Dry Zone'],
  Vijayapura: ['Northern Dry Zone'],
  Yadgir: ['North Eastern Dry Zone'],
};

export default karnatakaZones;
