// src/firebase/Firestore.js

import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCQP41IvTv2uZt-myLEUNU5I_YR_OAbeAY',
  authDomain: 'taskmaster-376d5.firebaseapp.com',
  projectId: 'taskmaster-376d5',
  storageBucket: 'taskmaster-376d5.firebasestorage.app',
  messagingSenderId: '809549101367',
  appId: '1:809549101367:android:e90ca83e13c07b086a82b2',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);


export const addTask = async (task) => {
  try {
    const newTask = {
      ...task,
      completed: false,
      createdAt: Timestamp.now(),
    };
    await addDoc(collection(db, 'tasks'), newTask);
  } catch (error) {
    console.error('Error adding task:', error);
  }
};


export const getTasks = async () => {
  try {
    const q = query(collection(db, 'tasks'), orderBy('dueDate'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return [];
  }
};



export const updateTask = async (id, updates) => {
  try {
    const ref = doc(db, 'tasks', id);
    await updateDoc(ref, updates);
  } catch (error) {
    console.error('Error updating task:', error);
  }
};


export const deleteTask = async (id) => {
  try {
    await deleteDoc(doc(db, 'tasks', id));
  } catch (error) {
    console.error('Error deleting task:', error);
  }
};


export const filterTasks = async ({ priority, completed }) => {
  try {
    let q = collection(db, 'tasks');

    if (priority) {
      q = query(q, where('priority', '==', priority));
    }

    if (completed !== undefined) {
      q = query(q, where('completed', '==', completed));
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error filtering tasks:', error);
    return [];
  }
};







