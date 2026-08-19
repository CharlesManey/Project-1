import { fetchIpDetails } from '../services/apiService';

let map: any = null;
let marker: any = null;

function initMap(lat: number, lng: number) {
  const container = document.getElementById('map');
  
  if (!container || map) return; 
  
  map = L.map(container).setView([lat, lng], 16);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const icon = L.icon ({
    iconUrl: './images/icon-location.svg',
    iconSize: [46, 56],
    iconAnchor: [23, 56]
  });
  
  marker = L.marker([lat, lng], { icon }).addTo(map);
}

function updateUI(data: any) {
  const { ip, location, isp } = data;

  document.getElementById('ip-content')!.textContent = ip;
  document.getElementById('location-content')!.textContent = `${location.city}, ${location.region} ${location.postalCode || ''}`;
  document.getElementById('timezone-content')!.textContent = `UTC ${location.timezone}`;
  document.getElementById('isp-content')!.textContent = isp;

  const latLng: [number, number] = [location.lat, location.lng];

  if (!map) {
    initMap(location.lat, location.lng)
    return;
  }

  map.setView(latLng, 16);
  marker?.setLatLng(latLng);
  map.invalidateSize();
}


document.getElementById('search-bar')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const input = (document.getElementById('search-input') as HTMLInputElement).value.trim();
  
  if (!input) return;
  
  const data = await fetchIpDetails(input);

  if (data) updateUI(data);
});

const data = await fetchIpDetails();

if (data) updateUI(data);




