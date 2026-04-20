
import { initializeApp } from "firebase/app";

import {getAuth,GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDPAciHCPw2K0e8owNDbGjb2PrJYFNNuw",
  authDomain: "cognisense-e395e.firebaseapp.com",
  projectId: "cognisense-e395e",
  storageBucket: "cognisense-e395e.appspot.com",
  messagingSenderId: "403734114589",
  appId: "1:403734114589:web:cb50171ffaf8335d2af1f4",
  measurementId: "G-YPSGWBR3W8"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export {auth,provider};