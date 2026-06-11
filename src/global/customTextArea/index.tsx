import styles from "./customTextArea.module.scss";

type Props = {
  label?: string;
  name: string;
  value: string;
  placeholder?: string;
  error?: string;
  rows?: number;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  style?: React.CSSProperties;
};

const CustomTextArea = ({ label, error, rows = 4, ...props }: Props) => {
  return (
    <div className={styles.wrapper}>
      {label && <label>{label}</label>}

      <textarea
        rows={rows}
        className={`${styles.textarea} ${error ? styles.errorInput : ""}`}
        {...props}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default CustomTextArea;
