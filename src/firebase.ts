import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBLrVeywDA_QG-DmkAxtA17Ha6Sk7rl1gA',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'ahdhan-4d097.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'ahdhan-4d097',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'ahdhan-4d097.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '796394635391',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:796394635391:web:dfcb7eb01b462076797f4a',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-HGFYQZPCWD',
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function uploadToCloudinary(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '');

  const response = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  return data.secure_url;
}
