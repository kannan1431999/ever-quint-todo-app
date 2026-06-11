import type { Option } from "../../types/boards.types";
import styles from "./customSelect.module.scss";

type Props = {
  label?: string;
  options: Option[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
  style?: React.CSSProperties;
};

const CustomSelect = ({
  label,
  options,
  value,
  error,
  onChange,
  ...props
}: Props) => {
  return (
    <div className={styles.wrapper}>
      {label && <label>{label}</label>}

      <select
        className={`${styles.select} ${error ? styles.errorInput : ""}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default CustomSelect;
