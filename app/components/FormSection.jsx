import styles from "./FormSection.module.css";

const FormSection = () => {
  return (
    <section className="section">
      <h2 className="subtitle">log new objectives</h2>
      <form className={styles.form}>
        <input
          type="text"
          placeholder="Objective title (e.g., Calibrate Sensors)"
          className={styles.input}
        />
        <textarea
          placeholder="Mission parameters and risk assessment"
          className={styles.textarea}
        ></textarea>
        <button type="submit" className={styles.button}>
          Transmit Task
        </button>
      </form>
    </section>
  );
};

export default FormSection;
