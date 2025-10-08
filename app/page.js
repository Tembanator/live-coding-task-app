"use client";
import styles from "./page.module.css";
import Header from "./components/Header";
import FormSection from "./components/FormSection";
import TaskContainer from "./components/TaskContainer";
import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const response = await fetch("/api/task");
    if (response.ok) {
      const data = await response.json();
      setTasks(data);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main className={styles.main}>
      <Header />
      <FormSection fetchTasks={fetchTasks} />
      <section className="section">
        <h2 className="subtitle">active dossiers</h2>
        <TaskContainer tasks={tasks} fetchTasks={fetchTasks} />
      </section>
    </main>
  );
}
