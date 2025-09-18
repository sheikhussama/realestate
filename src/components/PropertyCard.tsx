import { Link } from "react-router-dom";
import styles from "../styles/PropertyCard.module.css";
import type { Property } from "../types/Property";

interface Props {
  property: Property;
}

export default function PropertyCard({ property }: Props) {
  return (
    <Link to={`/property/${property.id}`} className={styles.card}>
      <img 
        src={property.image} 
        alt={property.title} 
        className={styles.image} 
      />
      <div className={styles.details}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.price}>
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(property.price)}
        </p>
        <p className={styles.bedrooms}>{property.bedrooms} bedrooms</p>
        <p className={styles.location}>{property.location}</p>
      </div>
    </Link>
  );
}