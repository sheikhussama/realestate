import styles from "../styles/FilterSortControls.module.css";

interface Props {
  search: string;
  minBedrooms: number;
  sortOrder: "asc" | "desc";
  onSearchChange: (val: string) => void;
  onBedroomsChange: (val: number) => void;
  onSortChange: (val: "asc" | "desc") => void;
}

export default function FilterSortControls({
  search,
  minBedrooms,
  sortOrder,
  onSearchChange,
  onBedroomsChange,
  onSortChange,
}: Props) {
  return (
    <div className={styles.controls}>
      <input
        type="text"
        placeholder="Search properties..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className={styles.input}
      />

      <input
        type="number"
        placeholder="Min bedrooms"
        value={minBedrooms}
        onChange={(e) => onBedroomsChange(Number(e.target.value))}
        className={styles.input}
      />

      <select
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value as "asc" | "desc")}
        className={styles.select}
      >
        <option value="asc">Price: Low → High</option>
        <option value="desc">Price: High → Low</option>
      </select>
    </div>
  );
}