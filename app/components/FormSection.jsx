"use client";
import { useState } from "react";
import styles from "./FormSection.module.css";
import { toast } from "sonner";
const FormSection = ({ fetchTasks }) => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const title = formData.get("title");
    const description = formData.get("description");

    setIsTransmitting(true);
    const response = await fetch("/api/task", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description }),
    });

    if (response.ok) {
      // Handle successful task creation
      toast.success("Objective has been transmitted");
      event.target.reset();
      fetchTasks(); // Refresh the task list
      setIsTransmitting(false);
    } else {
      // Handle error
      if (response.status === 400) {
        toast.error("Objective title is required");
        setIsTransmitting(false);
      }
      if (response.status === 500) {
        toast.error("Something went wrong. Please try again.");
        setIsTransmitting(false);
      }
    }
  };

  return (
    <section className="section">
      <h2 className="subtitle">log new objectives</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="title"
          type="text"
          placeholder="Objective title (e.g., Calibrate Sensors)"
          className={styles.input}
        />
        <textarea
          name="description"
          placeholder="Mission parameters and risk assessment"
          className={styles.textarea}
        ></textarea>
        <button
          type="submit"
          className={`${styles.button} ${isTransmitting ? styles.loading : ""}`}
          disabled={isTransmitting}
        >
          {isTransmitting ? "Transmitting..." : "Transmit Objective"}
        </button>
      </form>
    </section>
  );
};

export default FormSection;
