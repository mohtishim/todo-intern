import { db } from './firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';

// Real-time listener for tasks
export function subscribeToTasks(callback) {
  const unsubscribe = onSnapshot(collection(db, 'tasks'), (snapshot) => {
    const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(tasks);
  });
  return unsubscribe; // Call this to stop listening
}

// Add task to Firestore
export async function addTaskToFirestore(title) {
  try {
    await addDoc(collection(db, 'tasks'), { title, completed: false });
  } catch (error) {
    console.error('Error adding task:', error);
  }
}

// Toggle task completion in Firestore
export async function toggleTaskInFirestore(id, completed) {
  try {
    const taskRef = doc(db, 'tasks', id);
    await updateDoc(taskRef, { completed: !completed });
  } catch (error) {
    console.error('Error toggling task:', error);
  }
}

// Delete task from Firestore
export async function deleteTaskFromFirestore(id) {
  try {
    await deleteDoc(doc(db, 'tasks', id));
  } catch (error) {
    console.error('Error deleting task:', error);
  }
}