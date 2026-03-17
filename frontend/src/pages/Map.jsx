import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "../App.css";

// Fix marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const position = [13.977, 79.377];

function Map() {

  const location = useLocation();
  const navigate = useNavigate();

  const total = location.state?.total || 0;

  return (
    <div className="mapPage">

      <h2>Select Delivery Location</h2>

      {/* MAP */}
      <div className="map-container">
        <MapContainer center={position} zoom={13} className="map">
          <TileLayer
            attribution="© OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>Delivery Location 📍</Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* BUTTON */}
      <button
        className="payBtn"
        onClick={() => navigate("/payment", { state: { total } })}
      >
        Continue to Payment
      </button>

    </div>
  );
}

export default Map;