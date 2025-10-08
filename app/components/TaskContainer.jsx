import Task from "./Task";
import styles from "./TaskContainer.module.css";
import React from "react";

const TaskContainer = ({ tasks, fetchTasks }) => {
  return (
    <div className={styles.tasksContainer}>
      {tasks.length === 0 ? (
        <p className={styles.noTasks}>No active dossiers</p>
      ) : (
        tasks.map((task) => (
          <Task
            fetchTasks={fetchTasks}
            key={task._id}
            title={task.title}
            description={task.description}
            id={task._id}
            status={task.completed ? "completed" : "pending"}
          />
        ))
      )}
    </div>
  );
};

export default TaskContainer;
