import Button from "../Button";
import styles from "./ButtonDemo.module.css";

function ButtonDemo() {
  return (
    <section className={styles.wrapper}>
      <h1 className={styles.heading}>Button Demo</h1>

      <Button>Click me</Button>
      <Button primary>Primary Button</Button>
      <Button href="https://google.com" target="_blank">
        Go to Google
      </Button>

      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>

      <Button bordered>Bordered</Button>
      <Button rounded>Rounded</Button>
      <Button primary rounded>
        Primary Rounded
      </Button>

      <Button onClick={() => alert("Clicked!")}>Click Alert</Button>

      <Button disabled onClick={() => alert("Should not show")}>
        Disabled Button
      </Button>

      <Button loading onClick={() => console.log("Should not log")}>
        Loading Button
      </Button>
      <Button primary className={styles.customBtn}>
        Custom Styled
      </Button>
      <Button primary>
        <span>📧</span> Send Email
      </Button>
    </section>
  );
}

export default ButtonDemo;
