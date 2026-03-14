import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { ref, set,get,child,push,update,remove} from 'firebase/database';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const firebaseConfig = {
  apiKey: "AIzaSyDoxJf6FH2IriVzcu4iiNJbm_Emo_Bp3UI",
  authDomain: "app-project-farmatical.firebaseapp.com",
  databaseURL: "https://app-project-farmatical-default-rtdb.firebaseio.com",
  projectId: "app-project-farmatical",
  storageBucket: "app-project-farmatical.firebasestorage.app",
  messagingSenderId: "264403208467",
  appId: "1:264403208467:web:c8372bd8c4770cb5eff2e6",
  measurementId: "G-X98GLCNS9T"
};


const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, set,get, child,push,update,remove };