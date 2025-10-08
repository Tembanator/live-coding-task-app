import styles from "./Task.module.css";
import { Check, RefreshCw, Trash } from "lucide-react";
import React from "react";
import { toast } from "sonner";

const Task = ({ title, description, status, id, fetchTasks }) => {
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`/api/task/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        // Task deleted successfully
        toast.success("Objective deleted");
        fetchTasks(); // Refresh the task list
      } else {
        // Handle error
        if (response.status === 404) {
          toast.error("Objective not found");
          return;
        }
        if (response.status === 500) {
          toast.error("Something went wrong. Please try again.");
        }
      }
    } catch (error) {
      // Handle error
      toast.error("Something went wrong. Please try again.");
    }
  };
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
          <button
            onClick={() => handleComplete(id)}
            className={styles.editButton}
          >
            <Check size={12} />
          </button>
        ) : (
          <button
            onClick={() => handleRefresh(id)}
            className={styles.refreshButton}
          >
            <RefreshCw size={12} />
          </button>
        )}

        <button
          onClick={() => handleDelete(id)}
          className={styles.deleteButton}
        >
          <Trash size={12} />
        </button>
      </div>
    </div>
  );
};

export default Task;
