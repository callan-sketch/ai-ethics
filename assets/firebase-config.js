// Shared Firebase project for every Core Learning course (core-coaching-login).
// The web API key is public by design; access is controlled by Firestore rules.
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAN9BVXDo15Mav2zketm5jhKRoBjs2yYX8",
  authDomain: "core-coaching-login.firebaseapp.com",
  projectId: "core-coaching-login",
  storageBucket: "core-coaching-login.firebasestorage.app",
  messagingSenderId: "184932860937",
  appId: "1:184932860937:web:7023e588b1068ed2a824d8",
  measurementId: "G-M48JWEWV0D"
};

export const FUNCTIONS_BASE_URL = "https://us-central1-core-coaching-login.cloudfunctions.net";
export const PAY_HANDOFF_URL = "https://corelearning.co.za/pay.html";
export const FB_VERSION = "10.12.0";

export async function loadFirebase(){
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-app.js`);
  const authMod = await import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-auth.js`);
  const fsMod = await import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-firestore.js`);
  const app = initializeApp(FIREBASE_CONFIG);
  return { app, auth: authMod.getAuth(app), db: fsMod.getFirestore(app), authMod, fsMod };
}

export async function loadProfile(fb, uid){
  try {
    const snap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, 'users', uid));
    return snap.exists() ? snap.data() : {};
  } catch (err){
    console.error('Error loading profile:', err);
    return {};
  }
}
