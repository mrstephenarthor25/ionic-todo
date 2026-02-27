import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonList,
  IonLabel,
  IonButtons,
  IonIcon,
} from "@ionic/react";
import { trash } from "ionicons/icons";

/**
 * Define the shape of a Task object.
 * This ensures strong typing across the app.
 */
type Task = {
  id: string;
  text: string;
};

const Home: React.FC = () => {
  /**
   * State to store the current input value
   */
  const [task, setTask] = useState<string>("");

  /**
   * State to store the list of tasks
   */
  const [tasks, setTasks] = useState<Task[]>([]);

  /**
   * Adds a new task to the list
   */
  const addTask = (): void => {
    // Prevent adding empty tasks
    if (!task.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: task,
    };

    // Update state safely using functional update
    setTasks((prevTasks) => [...prevTasks, newTask]);

    // Clear input field
    setTask("");
  };

  /**
   * Deletes a task by its id
   */
  const deleteTask = (id: string): void => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  return (
    <IonPage>
      {/* Header Section */}
      <IonHeader>
        <IonToolbar>
          <IonTitle>My To-Do List</IonTitle>
        </IonToolbar>
      </IonHeader>

      {/* Main Content Area */}
      <IonContent className="ion-padding">

        {/* Input Section */}
        <IonItem>
          <IonInput
            placeholder="Enter a task..."
            value={task}
            onIonChange={(e) => setTask(e.detail.value ?? "")}
          />
          <IonButton onClick={addTask}>Add</IonButton>
        </IonItem>

        {/* Task List */}
        <IonList>
          {tasks.map((item) => (
            <IonItem key={item.id}>
              <IonLabel>{item.text}</IonLabel>

              {/* Delete Button */}
              <IonButtons slot="end">
                <IonButton
                  color="danger"
                  onClick={() => deleteTask(item.id)}
                >
                  <IonIcon icon={trash} />
                </IonButton>
              </IonButtons>
            </IonItem>
          ))}
        </IonList>

      </IonContent>
    </IonPage>
  );
};

export default Home;
