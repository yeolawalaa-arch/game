// Neighbourhoods with their own character: every area has its own street shops and stalls, and the HUD,
// map and phone name the area you are standing in.
import * as THREE from 'three';
import {spots, mat, box, sign, human} from './world.js';
import {isFemaleName} from './living.js';

// The four blocks round the crossing, the sea road, and the main roads between them.
export function districtAt(x, z) {
 if((x<-102.5&&z>=-65&&z<=-30)||(x>=-88&&x<=-67&&z>=-64&&z<=-40))return 'Juhu Coast (game)';
 if(x>=-89.5&&x<=-75&&z>=34&&z<=70)return 'Colaba Waterfront';
  if (x>105) return z<0?'Harbour Extension · business & hospital':'Harbour Extension · community district';
  if (x < -83) return 'Marine Drive';
  if (Math.abs(z) < 8 && Math.abs(x) < 90) return 'S.V. Road';
  if (Math.abs(x) < 8 && Math.abs(z) < 70) return 'Station Road';
  if (Math.abs(z) > 67 || x > 83) return 'Ring Road';
  if (x < 0) return z < 0 ? 'Bandra West' : 'Dadar';
  return z < 0 ? 'Andheri' : 'BKC';
}

// [id, name, sub, x, z, facing (radians), hours, awning colour, sign bg, vendor, goods colours, menu]
// menu rows: [item, price, energy, mood, health, line the vendor says]
const STALLS = [
  // Bandra West: bakery, fashion, juice
  ['bandraBakery', 'Bandstand Bakery', 'Fresh pav · brun maska · cakes', -11.2, -30, Math.PI / 2, [7, 22], 0xb5523b, '#5b2a1e', 'Joseph', [0xd9a35c, 0xe8c99a, 0x8a4b2a],
    [['Brun maska', 45, 6, 3, 0, 'Garam brun maska, chai ke saath best!'], ['Chocolate cake slice', 120, 4, 8, -1, 'Aaj ka fresh hai.'], ['Mawa cake', 60, 5, 5, 0, 'Irani style mawa cake.']]],
  ['bandraFashion', 'Hill Road Street Fashion', 'T-shirts · caps · bags', -11.2, -46, Math.PI / 2, [11, 22], 0x3a6fb0, '#1c3557', 'Sara', [0xe74c3c, 0x2ecc71, 0xf1c40f],
    [['Printed T-shirt', 299, 0, 7, 0, 'Bandra ka latest print!'], ['Baseball cap', 199, 0, 5, 0, 'Dhoop mein kaam aayegi.'], ['Tote bag', 249, 0, 4, 0, 'Canvas, strong hai.']]],
  ['bandraJuice', 'Fresh Juice Corner', 'Mosambi · sugarcane · falooda', -30, -66.5, Math.PI, [8, 23], 0x2e9e5b, '#164d2c', 'Imran', [0xf39c12, 0x27ae60, 0xe67e22],
    [['Mosambi juice', 60, 6, 4, 2, 'Abhi nichoda, ekdum fresh.'], ['Sugarcane juice', 40, 8, 3, 1, 'Ganne ka ras, adrak nimbu ke saath.'], ['Falooda', 110, 5, 8, -1, 'Royal falooda!']]],
  // Dadar: flowers, vada pav, kirana
  ['dadarFlowers', 'Dadar Phool Wala', 'Marigold · roses · gajra', -11.2, 30, Math.PI / 2, [6, 21], 0xe67e22, '#6b3410', 'Laxmi', [0xf39c12, 0xe74c3c, 0xffffff],
    [['Marigold mala', 50, 0, 6, 0, 'Pooja ke liye taaza genda.'], ['Rose bunch', 120, 0, 10, 0, 'Kisi ko dena hai kya?'], ['Mogra gajra', 40, 0, 6, 0, 'Khushboo dekho!']]],
  ['dadarVadaPav', 'Ashok Vada Pav', 'Vada pav · bhaji · chai', -11.2, 46, Math.PI / 2, [7, 23], 0xc0392b, '#5e1b14', 'Ashok', [0xd4a24c, 0x8b5a2b, 0x2ecc71],
    [['Vada pav', 20, 10, 4, -1, 'Teekhi chutney daalun?'], ['Kanda bhaji plate', 40, 8, 4, -1, 'Garam garam!'], ['Cutting chai', 12, 6, 3, 0, 'Ek cutting, aur kuch?']]],
  ['dadarKirana', 'Shree Ganesh Kirana', 'Groceries · daily needs', -30, 66.5, 0, [7, 22], 0xd35400, '#5c2a08', 'Mahesh', [0xf5deb3, 0xc0392b, 0x2980b9],
    [['Atta & dal pack', 320, 0, 2, 2, 'Mahine ka ration?'], ['Biscuits & namkeen', 60, 4, 4, 0, 'Chai ke saath.'], ['Detergent', 120, 0, 2, 0, 'Bada pack lo, sasta padega.']]],
  // Andheri: mobile repair, chemist, chai tapri
  ['andheriMobile', 'Mobile Repair & Recharge', 'Screen guard · charger · recharge', 11.2, -30, -Math.PI / 2, [10, 22], 0x34495e, '#1b2631', 'Farhan', [0x2c3e50, 0x95a5a6, 0x3498db],
    [['Mobile recharge', 239, 0, 4, 0, 'Recharge ho gaya, 28 din.'], ['Phone charger', 399, 0, 3, 0, 'Fast charging wala.'], ['Screen guard', 150, 0, 3, 0, 'Lagaa deta hoon, ek minute.']]],
  ['andheriChemist', 'Andheri Medical Store', 'Chemist · first aid', 11.2, -46, -Math.PI / 2, [8, 23], 0x16a085, '#0b5345', 'Dr. Kavita', [0xffffff, 0x1abc9c, 0xe74c3c],
    [['ORS & glucose', 60, 6, 1, 6, 'Dhoop mein ye zaroor lo.'], ['First aid kit', 250, 0, 2, 10, 'Ghar mein rakhna.'], ['Vitamin tablets', 180, 2, 1, 8, 'Din mein ek.']]],
  ['andheriChai', 'Bhau ki Chai Tapri', 'Cutting chai · bun maska', 30, -66.5, Math.PI, [5, 24], 0x8e44ad, '#4a235a', 'Bhau', [0x8b5a2b, 0xd4a24c, 0xffffff],
    [['Cutting chai', 12, 6, 3, 0, 'Ek cutting garam!'], ['Bun maska', 30, 6, 3, 0, 'Makkhan extra?'], ['Masala chai', 20, 7, 4, 0, 'Adrak elaichi wali.']]],
  // BKC: books, salad bar, shoe shine
  ['bkcBooks', 'BKC Book & Stationery', 'Books · notebooks · pens', 11.2, 30, -Math.PI / 2, [10, 21], 0x2c3e50, '#17202a', 'Nandini', [0x2980b9, 0xc0392b, 0xf1c40f],
    [['Paperback novel', 299, 0, 9, 0, 'Bestseller hai ye.'], ['Notebook & pen', 80, 0, 3, 0, 'Office ke liye?'], ['Career guide book', 350, 0, 4, 0, 'Interview mein kaam aayegi.']]],
  ['bkcSalad', 'Green Bowl Salad Bar', 'Salads · wraps · smoothies', 11.2, 46, -Math.PI / 2, [8, 22], 0x27ae60, '#145a32', 'Tanvi', [0x2ecc71, 0xe74c3c, 0xf1c40f],
    [['Chicken wrap', 220, 9, 5, 2, 'Office lunch?'], ['Paneer salad bowl', 260, 8, 5, 4, 'High protein!'], ['Banana smoothie', 150, 7, 5, 2, 'Thanda thanda.']]],
  ['bkcShoeShine', 'Shoe Shine & Repair', 'Polish · sole repair', 30, 66.5, 0, [9, 20], 0x6e2c00, '#3b1800', 'Raju', [0x1b1b1b, 0x6e2c00, 0x95a5a6],
    [['Shoe polish', 50, 0, 5, 0, 'Chamka dunga, dekhna!'], ['Sole repair', 150, 0, 4, 0, 'Ek din chalega aur saal bhar.'], ['NAAW sneaker clean', 120, 0, 7, 0, 'Sneaker ekdum naya lagega.']]],
  // Marine Drive: sea-face snacks
  ['mdBhel', 'Chowpatty Bhel Puri', 'Bhel · sev puri · pani puri', -86.2, -40, -Math.PI / 2, [16, 24], 0xf1c40f, '#7d6608', 'Govind', [0xf5deb3, 0xe67e22, 0x27ae60],
    [['Bhel puri', 40, 6, 6, -1, 'Teekha ya meetha?'], ['Pani puri (6)', 40, 5, 8, -1, 'Ek aur dun?'], ['Sev puri', 50, 6, 6, -1, 'Sea face pe best lagta hai.']]],
  ['mdCoconut', 'Nariyal Pani', 'Tender coconut water', -86.2, -15, -Math.PI / 2, [8, 22], 0x229954, '#0e4d2a', 'Suresh', [0x27ae60, 0x1e8449, 0xf5deb3],
    [['Tender coconut', 60, 7, 4, 4, 'Malai bhi khaoge?'], ['Coconut malai', 30, 4, 3, 1, 'Meethi malai.']]],
  ['mdCorn', 'Bhutta & Chana', 'Roasted corn · masala chana', -86.2, 15, -Math.PI / 2, [16, 24], 0xd68910, '#6e4408', 'Shabnam', [0xf4d03f, 0x7b241c, 0xe67e22],
    [['Roasted bhutta', 40, 6, 6, 0, 'Nimbu masala lagaun?'], ['Masala chana', 30, 5, 4, 1, 'Garam chana!']]],
  ['mdKulfi', 'Marine Drive Kulfi', 'Kulfi · gola', -86.2, 40, -Math.PI / 2, [12, 24], 0x5dade2, '#1b4f72', 'Pinto', [0xf9e79f, 0xe8daef, 0xf1948a],
    [['Malai kulfi', 50, 3, 8, 0, 'Matka kulfi!'], ['Kala khatta gola', 40, 3, 7, -1, 'Garmi mein best.']]],
  // East ring: for drivers
  ['ringGarage', 'Sai Garage & Puncture', 'Car repair · puncture · wash', 86.2, -35, Math.PI / 2, [8, 21], 0x7f8c8d, '#2c3e50', 'Bablu', [0x2c3e50, 0x7f8c8d, 0xe67e22],
    [['Car wash', 300, 0, 4, 0, 'Gaadi chamak jaayegi.'], ['Full car repair', 1500, 0, 2, 0, 'Dent nikaal diye, ab nayi jaisi.', 'repair'], ['Puncture fix', 100, 0, 1, 0, 'Ho gaya, hawa bhi bhar di.']]],
  ['ringDhaba', 'Highway Dhaba', 'Thali · paratha · lassi', 86.2, 35, Math.PI / 2, [7, 24], 0xa04000, '#4d1f00', 'Harpreet', [0xd4a24c, 0xf5deb3, 0xffffff],
    [['Punjabi thali', 180, 18, 6, 0, 'Bhar pet khaana!'], ['Aloo paratha', 90, 12, 5, 0, 'Makkhan ke saath.'], ['Lassi', 60, 6, 6, 1, 'Meethi ya namkeen?']]],
  ['juhuChaat', 'Juhu Beach Chaat & Chai', 'Bhel puri · cutting chai · nariyal', -111.5, -33.5, Math.PI, [7,23], 0xb14b3d, '#64413a', 'Anjali', [0xceb278,0x9f7943,0x9c3e35],
    [['Cutting chai',15,6,4,1,'Garam chai, beach ki hawa ke saath!'],['Bhel puri',45,8,6,0,'Thoda teekha, thoda meetha!'],['Nariyal pani',35,7,3,2,'Thanda nariyal pani!']]],

];

function kiosk(parent, row) {
  const [id, name, sub, x, z, rot, , awning, bg, , goods] = row;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; parent.add(g);
  const wood = mat(0x6b4a2e), steel = mat(0x8a8f93, .4, .6), cloth = mat(awning, .8), white = mat(0xf2efe6), dark = mat(0x2b2b2b);
  // counter, back wall, side walls, posts and a sloped awning
  box(g, wood, 0, .55, .25, 2.6, 1.1, .7); box(g, white, 0, 1.11, .25, 2.7, .05, .8);
  box(g, wood, 0, 1.4, -.55, 2.6, 2.8, .1); for (const sx of [-1.3, 1.3]) box(g, wood, sx, 1.4, -.15, .08, 2.8, .9);
  for (const sx of [-1.32, 1.32]) box(g, steel, sx, 1.55, .65, .06, 3.1, .06, false);
  const aw = box(g, cloth, 0, 2.95, .45, 3.0, .08, 1.5, false); aw.rotation.x = .22;
  for (let k = -1.35; k <= 1.36; k += .3) { const f = box(g, k % .6 < .3 ? white : cloth, k, 2.75, 1.18, .3, .32, .04, false); f.rotation.x = .1; }
  // goods on the counter and shelves behind
  for (let i = 0; i < 5; i++) box(g, mat(goods[i % goods.length], .6), -1.0 + i * .5, 1.24, .3, .32, .22, .32, false);
  for (let s = 0; s < 2; s++) { box(g, wood, 0, 1.55 + s * .55, -.42, 2.4, .04, .22, false); for (let i = 0; i < 6; i++) box(g, mat(goods[(i + s) % goods.length], .6), -1.0 + i * .4, 1.68 + s * .55, -.42, .24, .22, .18, false); }
  box(g, dark, 0, .04, .25, 2.7, .08, .8, false);
  sign(g, name.toUpperCase(), sub.toUpperCase(), 0, 3.35, 1.0, 2.7, .55, 0, bg, '#fbeedd');
  return g;
}

export function addStalls(world) {
  const city = world.city; world.stalls = [];
  for (const row of STALLS) {
    const [id, name, sub, x, z, rot, hours, , , vendor, , menu] = row;
    const g = kiosk(city, row);
    // the shopkeeper stands behind the counter
    const v = human(g, { shirt: [0x7d6608, 0x1f618d, 0x922b21, 0x196f3d, 0x6c3483][STALLS.indexOf(row) % 5], pants: 0x3b3b3b, skin: [0xa36a4d, 0xb4805a, 0x8d5b40, 0xc38b68][STALLS.indexOf(row) % 4], hairLong: isFemaleName(vendor) || /Kavita|Laxmi|Sara|Shabnam|Nandini|Tanvi|Harpreet/.test(vendor), height: 1 });
    v.g.position.set(0, 0, -.2); v.g.traverse(o => { o.userData.noCollider = true; });
    // where you stand to buy: in front of the counter
    const fx = x + Math.sin(rot) * 1.6, fz = z + Math.cos(rot) * 1.6;
    const spot = { id, x: fx, z: fz, label: name, sub: sub + ' · ' + hours[0] + ':00–' + hours[1] + ':00', kind: 'stall', district: districtAt(x, z), from: hours[0], to: hours[1], vendor, menu };
    spots.push(spot); world.stalls.push({ spot, g, vendor: v });
  }
  // every place now reports the area it is really in
  for (const s of spots) if (Number.isFinite(s.x) && s.kind!=='travel') s.district = districtAt(s.x, s.z);
  return world;
}
