import { UserState, Task, FocusSession } from '../types';
import { db, auth } from '../lib/firebase';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs, 
  query, 
  where,
  deleteDoc,
  onSnapshot,
  getDocFromServer
} from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const message = error instanceof Error ? error.message : String(error);
  
  const errInfo: FirestoreErrorInfo = {
    error: message,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  
  console.error('Firestore Error Details:', errInfo);
  
  // Create a more user-friendly error message for the UI
  let friendlyMessage = message;
  if (message.includes('permission-denied') || message.includes('Missing or insufficient permissions')) {
    friendlyMessage = "Firestore Permission Denied. Please make sure you have published the Security Rules in your Firebase Console (Firestore Database > Rules).";
  } else if (message.includes('offline') || message.includes('unavailable')) {
    friendlyMessage = "Could not connect to Firestore. Please check your internet or verify that you have created the Firestore Database in your Firebase Console.";
  } else if (message.includes('not-found')) {
    friendlyMessage = "Firestore resource not found. Make sure the database exists.";
  }

  throw new Error(friendlyMessage);
}

export function hashPassword(pw: string): string {
  let h = 0;
  for (let i = 0; i < pw.length; i++) h = Math.imul(31, h) + pw.charCodeAt(i) | 0;
  return h.toString(36);
}

export const DB = {
  async testConnection() {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
      console.log("Firestore connection test: Success");
      return true;
    } catch (error: any) {
      if (error.message.includes('offline') || error.message.includes('unavailable')) {
        console.warn("Firestore connection test: Offline/Unavailable");
        return false;
      }
      // Permission denied on 'test/connection' is actually a good sign (it means we reached the server)
      if (error.message.includes('permission')) {
        console.log("Firestore connection test: Server reached (Permission Denied as expected)");
        return true;
      }
      console.error("Firestore connection test: Failed", error.message);
      return false;
    }
  },

  async getUser(uid: string): Promise<UserState | null> {
    const path = `users/${uid}`;
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data() as UserState;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async getUserByUsername(username: string): Promise<UserState | null> {
    const path = `usernames/${username.toLowerCase()}`;
    try {
      const userRef = doc(db, 'usernames', username.toLowerCase());
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const { uid } = userSnap.data();
        return await this.getUser(uid);
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async checkUsernameExists(username: string): Promise<boolean> {
    const path = `usernames/${username.toLowerCase()}`;
    try {
      const userRef = doc(db, 'usernames', username.toLowerCase());
      const userSnap = await getDoc(userRef);
      return userSnap.exists();
    } catch (error) {
      // If it's a permission error, it might be because we're checking before auth
      // But we allowed public 'get' on usernames, so this should work.
      if (error instanceof Error && error.message.includes('permission')) {
        return false; // Assume it doesn't exist or we can't check
      }
      handleFirestoreError(error, OperationType.GET, path);
      return false;
    }
  },

  async saveUser(user: UserState): Promise<boolean> {
    if (!user.uid || !user.username) return false;
    const path = `users/${user.uid}`;
    try {
      // Save user profile
      await setDoc(doc(db, 'users', user.uid), user);
      
      // Save username mapping (if not already there)
      const usernameRef = doc(db, 'usernames', user.username.toLowerCase());
      const usernameSnap = await getDoc(usernameRef);
      if (!usernameSnap.exists()) {
        await setDoc(usernameRef, { uid: user.uid, email: user.email });
      }
      
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      return false;
    }
  },

  async updateUserData(uid: string, update: Partial<UserState>): Promise<void> {
    const path = `users/${uid}`;
    try {
      await updateDoc(doc(db, 'users', uid), update);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  // Task operations
  async saveTask(uid: string, task: Task): Promise<void> {
    const path = `users/${uid}/tasks/${task.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'tasks', task.id), { ...task, userId: uid });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async deleteTask(uid: string, taskId: string): Promise<void> {
    const path = `users/${uid}/tasks/${taskId}`;
    try {
      await deleteDoc(doc(db, 'users', uid, 'tasks', taskId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  // Session operations
  async saveSession(uid: string, session: FocusSession): Promise<void> {
    const path = `users/${uid}/sessions/${session.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'sessions', session.id), { ...session, userId: uid });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  // Real-time listeners
  subscribeToUser(uid: string, callback: (user: UserState) => void) {
    const path = `users/${uid}`;
    return onSnapshot(doc(db, 'users', uid), (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.data() as UserState);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });
  },

  subscribeToTasks(uid: string, callback: (tasks: Task[]) => void) {
    const path = `users/${uid}/tasks`;
    return onSnapshot(collection(db, 'users', uid, 'tasks'), (snapshot) => {
      const tasks = snapshot.docs.map(doc => doc.data() as Task);
      callback(tasks);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });
  },

  subscribeToSessions(uid: string, callback: (sessions: FocusSession[]) => void) {
    const path = `users/${uid}/sessions`;
    return onSnapshot(collection(db, 'users', uid, 'sessions'), (snapshot) => {
      const sessions = snapshot.docs.map(doc => doc.data() as FocusSession);
      callback(sessions);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });
  }
};
