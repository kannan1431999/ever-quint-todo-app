import { useState, type KeyboardEvent } from "react";
import styles from "./chipInput.module.scss";

type Props = {
  label?: string;
  placeholder?: string;
  value: string[];
  error?: string | string[];
  onChange: (chips: string[]) => void;
};

const ChipInput = ({
  label,
  placeholder = "Add tag...",
  value,
  error,
  onChange,
}: Props) => {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;

    e.preventDefault();

    const chip = inputValue.trim();

    if (!chip) return;

    if (value.includes(chip)) {
      setInputValue("");
      return;
    }

    onChange([...value, chip]);
    setInputValue("");
  };

  const removeChip = (chipToRemove: string) => {
    onChange(value.filter((chip) => chip !== chipToRemove));
  };

  return (
    <div className={styles.wrapper}>
      {label && <label>{label}</label>}

      <div className={`${styles.container} ${error ? styles.errorInput : ""}`}>
        {value.map((chip) => (
          <div key={chip} className={styles.chip}>
            <span>{chip}</span>

            <button type="button" onClick={() => removeChip(chip)}>
              ×
            </button>
          </div>
        ))}

        <input
          className={styles.input}
          value={inputValue}
          placeholder={placeholder}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default ChipInput;
