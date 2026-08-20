import { fetchIpDetails } from '../services/apiService';
import { isValidIP, isValidDomain } from '../utils/formValidation';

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
  var popup = L.popup();
  function onMapClick(e:any) {
    popup
        .setLatLng(e.latlng)
        .setContent("Coordinates: " + e.latlng.toString())
        .openOn(map);
  }
  map.on('click', onMapClick);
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
  marker.bindPopup(`Coordinates: ${[latLng]}`);
  var popup = L.popup();
  function onMapClick(e:any) {
    popup
        .setLatLng(e.latlng)
        .setContent("Coordinates: " + e.latlng.toString())
        .openOn(map);
  }
  map.on('click', onMapClick);
}


document.getElementById('search-bar')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const input = (document.getElementById('search-input') as HTMLInputElement).value.trim();
  
  const errorMessage = document.getElementById('search-error');

  if (errorMessage) {
    errorMessage.textContent = '';
  }

  if (!input) {
    if (errorMessage) {
      errorMessage.textContent = 'Please enter a valid IP address or Domain.';
    }
    return;
  }

  if (!isValidIP(input) && !isValidDomain(input)) {
    if (errorMessage) {
      errorMessage.textContent = 'Please enter a valid IP address or Domain.';
    }
    return;
  }
  
  const data = await fetchIpDetails(input);

  if (data) updateUI(data);
});

  const data = await fetchIpDetails();

  if (data) updateUI(data);




