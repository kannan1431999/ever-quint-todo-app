import { FaSortAmountDown } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";

import styles from "./sortDropdown.module.scss";

type SortOption = {
  label: string;
  value: string;
};

type Props = {
  value: string;
  options: SortOption[];
  onChange: (value: string) => void;
};

const SortDropdown = ({ value, options, onChange }: Props) => {
  return (
    <div className={styles.wrapper}>
      <FaSortAmountDown className={styles.icon} />

      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <IoChevronDown className={styles.arrow} />
    </div>
  );
};

export default SortDropdown;
