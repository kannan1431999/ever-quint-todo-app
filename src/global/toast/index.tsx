import styles from "./toast.module.scss";

type Props = {
  message: string;
  type?: string;
};

const Toast = ({
  message,
  type = "success",
}: Props) => {
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      {message}
    </div>
  );
};

export default Toast;