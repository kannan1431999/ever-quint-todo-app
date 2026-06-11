import { useState } from "react";
import styles from "./Dropdown.module.scss";
import type { Option } from "../../types/boards.types";

type DropdownProps = {
  options: Option[];
  placeholder?: string;
  isMulti?: boolean;
  value: string | string[];
  onChange: (value: string | string[]) => void;
};

const Dropdown = (props: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const getDisplayValue = () => {
    if (props.isMulti) {
      if (!props.value.length) {
        return props.placeholder || "Select";
      }

      return props.options
        .filter((option) => props.value.includes(option.value))
        .map((option) => option.label)
        .join(", ");
    }

    return (
      props.options.find((option) => option.value === props.value)?.label ||
      props.placeholder ||
      "Select"
    );
  };

  const handleMultiSelect = (value: string) => {
    if (!props.isMulti) return;

    const updatedValues = Array.isArray(props.value)
      ? props.value.includes(value)
        ? props.value.filter((v) => v !== value)
        : [...props.value, value]
      : [];

    props.onChange(updatedValues);
  };

  const handleSingleSelect = (value: string) => {
    if (props.isMulti) return;

    props.onChange(value);
    setIsOpen(false);
  };

  return (
    <div className={styles.dropdown}>
      <button
        className={styles.trigger}
        style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div>
        {getDisplayValue()}
        </div>
        {!props.isMulti && props.value && (
          <div
            className={styles.clear}
            onClick={(e) => {
              e.stopPropagation();
              props.onChange("");
            }}
          >
            ✕
          </div>
        )}
      </button>

      {isOpen && (
        <div className={styles.menu}>
          {props.options.map((option) => (
            <div
              key={option.value}
              className={styles.option}
              onClick={() =>
                props.isMulti
                  ? handleMultiSelect(option.value)
                  : handleSingleSelect(option.value)
              }
            >
              {props.isMulti && (
                <input
                  type="checkbox"
                  checked={props.value.includes(option.value)}
                  readOnly
                />
              )}

              <span>{option.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
