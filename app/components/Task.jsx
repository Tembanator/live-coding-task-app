import styles from "./Task.module.css";
import { Check, RefreshCw, Trash } from "lucide-react";
import React from "react";

const Task = ({ title, description, status }) => {
  return (
    <div
      className={`${styles.task} ${
        status === "completed" ? styles.completed : styles.pending
      }`}
    >
      <div>
        <span className={`${styles.taskStatus}`}>{status}</span>
        <h3 className={styles.taskTitle}>{title}</h3>
        <p className={styles.taskDescription}>{description}</p>
      </div>
      <div className={styles.taskActions}>
        {status === "pending" ? (
          <button className={styles.editButton}>
            <Check size={12} />
          </button>
        ) : (
          <button className={styles.refreshButton}>
            <RefreshCw size={12} />
          </button>
        )}

        <button className={styles.deleteButton}>
          <Trash size={12} />
        </button>
      </div>
    </div>
  );
};

export default Task;
