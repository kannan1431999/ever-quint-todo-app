import styles from "./customTextInput.module.scss";

type Props = {
  label?: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  style?: React.CSSProperties;
};

const CustomTextInput = ({ label, error, ...props }: Props) => {
  return (
    <div className={styles.wrapper}>
      {label && <label>{label}</label>}

      <input
        className={`${styles.input} ${error ? styles.errorInput : ""}`}
        {...props}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default CustomTextInput;
