import { useState, useMemo } from "react";
import rawProperties from "../data/properties.json";
import PropertyCard from "../components/PropertyCard";
import FilterSortControls from "../components/FilterSortControls";
import type { Property } from "../types/Property";
import styles from "../styles/PropertyListPage.module.css";

const properties: Property[] = rawProperties as Property[];

export default function PropertyListPage() {
  const [search, setSearch] = useState("");
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const filtered = useMemo(() => {
    return properties
      .filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((p) => p.bedrooms >= minBedrooms)
      .sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price
      );
  }, [search, minBedrooms, sortOrder]);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        <h1 className={styles.heading}> Real Estate Listings Dashboard</h1>
        {/* Controls */}
        <FilterSortControls
          search={search}
          minBedrooms={minBedrooms}
          sortOrder={sortOrder}
          onSearchChange={setSearch}
          onBedroomsChange={setMinBedrooms}
          onSortChange={setSortOrder}
        />

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <p className={styles.empty}>No properties found. Try adjusting your filters.</p>
        ) : (
          <div className={styles.grid}>
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}