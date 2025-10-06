import styles from "./page.module.css";
import Header from "./components/Header";
import FormSection from "./components/FormSection";
import TaskContainer from "./components/TaskContainer";

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <FormSection />
      <section className="section">
        <h2 className="subtitle">active dossiers</h2>
        <TaskContainer />
      </section>
    </main>
  );
}
