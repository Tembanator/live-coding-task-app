import Task from "./Task";
import styles from "./TaskContainer.module.css";
import React from "react";

const TaskContainer = () => {
  return (
    <div className={styles.tasksContainer}>
      <p className={styles.noTasks}>No active dossiers</p>
      <Task
        title="Sample Task Title"
        description="Sample task description detailing mission parameters and risk assessment."
        status="pending"
      />
      <Task
        title="Sample Task Title"
        description="Sample task description detailing mission parameters and risk assessment."
        status="completed"
      />
    </div>
  );
};

export default TaskContainer;
