// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ...hUQ", // your config key
  authDomain: "algoexpo.firebaseapp.com",
  projectId: "algoexpo",
  storageBucket: "algoexpo.appspot.com",
  messagingSenderId: "546168466177",
  appId: "1:546168466177:web:6e44f75298eb66f01a7f3f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// When form is submitted
document.getElementById("goalForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  // Get input values
  const platform = document.getElementById("platform").value;
  const topic = document.getElementById("topic").value;
  const problems = document.getElementById("problems").value;
  const progress = document.getElementById("progress").value;
  const notes = document.getElementById("notes").value;

  try {
    // Add new document to Firestore
    const docRef = await addDoc(collection(db, "dailyGoals"), {
      platform,
      topic,
      problems,
      progress,
      notes,
      timestamp: new Date()
    });

    // Show success message
    alert("Goal Saved to Firebase!");

    // Create new goal card
    const time = new Date().toLocaleString();
    const feed = document.getElementById("goalFeed");

    const goalHTML = `
      <div class="bg-white dark:bg-gray-800 p-5 rounded-lg shadow mb-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-green-400"></div>
          <div class="w-full">
            <div class="flex justify-between items-center">
              <div>
                <p class="font-semibold text-green-700 dark:text-green-300">Daily Goal</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">🗓️ ${time}</p>
              </div>
            </div>
            <div class="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              <p><strong>Platform:</strong> ${platform}</p>
              <p><strong>Topic:</strong> ${topic}</p>
              <p><strong>Problems:</strong> ${problems}</p>
              <p><strong>Progress:</strong> ${progress}%</p>
              ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ""}
            </div>
            <div class="flex gap-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
              <button class="hover:text-green-600">✅ Mark Done</button>
              <button class="hover:text-green-600">💬 Comment</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Add to top of goal feed
    feed.insertAdjacentHTML("afterbegin", goalHTML);

    // Reset form
    document.getElementById("goalForm").reset();

  } catch (error) {
    console.error("Error adding goal:", error);
    alert("Failed to save goal.");
  }
});

// On page load: Load all existing goals
document.addEventListener("DOMContentLoaded", async () => {
  const feed = document.getElementById("goalFeed");

  try {
    const querySnapshot = await getDocs(collection(db, "dailyGoals"));
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const time = data.timestamp?.toDate().toLocaleString() || "Unknown Time";

      const goalHTML = `
        <div class="bg-white dark:bg-gray-800 p-5 rounded-lg shadow mb-4">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-full bg-green-400"></div>
            <div class="w-full">
              <div class="flex justify-between items-center">
                <div>
                  <p class="font-semibold text-green-700 dark:text-green-300">Daily Goal</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">🗓️ ${time}</p>
                </div>
              </div>
              <div class="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                <p><strong>Platform:</strong> ${data.platform}</p>
                <p><strong>Topic:</strong> ${data.topic}</p>
                <p><strong>Problems:</strong> ${data.problems}</p>
                <p><strong>Progress:</strong> ${data.progress}%</p>
                ${data.notes ? `<p><strong>Notes:</strong> ${data.notes}</p>` : ""}
              </div>
              <div class="flex gap-4 mt-3 text-sm text-gray-500 dark:text-gray-400">
                <button class="hover:text-green-600">✅ Mark Done</button>
                <button class="hover:text-green-600">💬 Comment</button>
              </div>
            </div>
          </div>
        </div>
      `;

      // Add to bottom (older first)
      feed.insertAdjacentHTML("beforeend", goalHTML);
    });
  } catch (error) {
    console.error("Error loading goals:", error);
  }
});