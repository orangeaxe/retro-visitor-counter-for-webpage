// Retro Visitor Counter
// Replace firebaseConfig with your Firebase web app config.

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const COUNTER_PATH = "visitorCounter/count";
const DIGITS = 5;
const COUNT_ONCE_PER_SESSION = true;
const SESSION_KEY = "retroVisitorCounterCounted:" + COUNTER_PATH;

const counterEl = document.getElementById("visitor-counter");

function renderCount(value) {
  const number = Number.isFinite(Number(value)) ? Number(value) : 0;
  counterEl.textContent = String(number).padStart(DIGITS, "0");
}

function renderError() {
  counterEl.classList.add("error");
  counterEl.textContent = "ERROR";
}

async function startCounter() {
  if (!counterEl) return;

  counterEl.classList.add("loading");

  try {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.database();
    const ref = db.ref(COUNTER_PATH);

    ref.on("value", (snapshot) => {
      renderCount(snapshot.val() || 0);
      counterEl.classList.remove("loading");
    });

    const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";

    if (!COUNT_ONCE_PER_SESSION || !alreadyCounted) {
      await ref.transaction((current) => {
        return (current || 0) + 1;
      });

      sessionStorage.setItem(SESSION_KEY, "1");
    }
  } catch (error) {
    console.error("Retro Visitor Counter error:", error);
    renderError();
  }
}

startCounter();
