import { useParams } from "react-router-dom";
import rawProperties from "../data/properties.json"; 
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import type { ChartData, ChartOptions } from "chart.js";  // ✅ FIXED
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { Property } from "../types/Property";
import styles from "../styles/PropertyListDetailsPage..module.css";

// ✅ Register needed chart types
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// ✅ Cast to Property[]
const properties: Property[] = rawProperties as Property[];

// ✅ Fix Leaflet marker icon
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function PropertyDetailPage() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Property not found
      </p>
    );
  }

  // ✅ Mock price history
  const priceHistory: number[] = [
    property.price * 0.9,
    property.price * 0.95,
    property.price,
  ];

  // ✅ Strongly typed chart data
  const chartData: ChartData<"line"> = {
    labels: ["2021", "2022", "2023"],
    datasets: [
      {
        label: "Price History",
        data: priceHistory,
        borderColor: "#0070f3",
        backgroundColor: "rgba(0, 112, 243, 0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  // ✅ Strongly typed chart options
  const chartOptions: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        ticks: {
          callback: function (tickValue) {
            if (typeof tickValue === "number") {
              return `$${tickValue.toLocaleString()}`;
            }
            return tickValue;
          },
        },
      },
    },
  };

  return (
    <div className={styles.detailWrapper}>
      <h2 className={styles.heading}>
        {property.title}
      </h2>

      {/* Property Image */}
      <img
        src={property.image}
        alt={property.title}
        style={{
          width: "100%",
          borderRadius: "10px",
          marginBottom: "1.5rem",
        }}
      />

      {/* Property Info */}
      <p className={styles.color}>
        <strong>Price: </strong>
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(property.price)}
      </p>
      <p className={styles.color}>
        <strong>Bedrooms: </strong> {property.bedrooms}
      </p>
      <p className={styles.color}>
        <strong>Location: </strong> {property.location}
      </p>

      {/* ✅ Price Chart */}
      <div className={styles.priceChart}>
        <h3 className={styles.color}>Price Chart</h3>
        <Line key={property.id} data={chartData} options={chartOptions} />
      </div>

      {/* ✅ Map */}
      <div className={styles.map}>
        <h3 className={styles.color}>Map Location</h3>
        <MapContainer
          center={[37.7749, -122.4194]} // Dummy location (SF)
          zoom={12}
          className={styles.mapContainer}
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[37.7749, -122.4194]}>
            <Popup>{property.title}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}