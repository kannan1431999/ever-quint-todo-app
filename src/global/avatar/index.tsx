import styles from "./avatar.module.scss";

type Props = {
  name: string;
};

const Avatar = ({ name }: Props) => {
  return <div className={styles.avatar}>{name.charAt(0).toUpperCase()}</div>;
};

export default Avatar;
