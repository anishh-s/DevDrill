// recommendation-ml.js
document.addEventListener("DOMContentLoaded", () => {
    const inputVector = JSON.parse(localStorage.getItem("mlInput"));
    const problems = [
      { title: "Two Sum", platform: 0, Arrays: 1, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 0, Strings: 0, skill: 0 },
      { title: "Longest Palindromic Substring", platform: 0, Arrays: 0, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 0, Strings: 1, skill: 2 },
      { title: "Turbo Sort", platform: 1, Arrays: 0, "Dynamic Programming": 0, Recursion: 0, Sorting: 1, Graphs: 0, Strings: 0, skill: 0 },
      { title: "City and Flood", platform: 1, Arrays: 0, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 1, Strings: 0, skill: 2 },
      { title: "Array Manipulation", platform: 2, Arrays: 1, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 0, Strings: 0, skill: 1 },
      { title: "Matrix Layer Rotation", platform: 2, Arrays: 0, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 1, Strings: 0, skill: 2 },
      { title: "House Robber", platform: 0, Arrays: 0, "Dynamic Programming": 1, Recursion: 0, Sorting: 0, Graphs: 0, Strings: 0, skill: 1 },
      { title: "Camel Case", platform: 2, Arrays: 0, "Dynamic Programming": 0, Recursion: 0, Sorting: 0, Graphs: 0, Strings: 1, skill: 0 },
    ];
  
    const input = tf.tensor([inputVector]);
    const dataset = problems.map(p => [
      p.platform,
      p.Arrays,
      p["Dynamic Programming"],
      p.Recursion,
      p.Sorting,
      p.Graphs,
      p.Strings,
      p.skill
    ]);
  
    const distances = dataset.map((vec, idx) => {
      const dist = tf.tensor(vec).sub(input).square().sum().arraySync();
      return { index: idx, dist };
    });
  
    distances.sort((a, b) => a.dist - b.dist);
    const top3 = distances.slice(0, 3).map(d => problems[d.index]);
  
    const container = document.getElementById("recommendationContainer");
    container.innerHTML = top3.map(p => `
      <div class="bg-white p-4 rounded shadow-md mb-4">
        <h3 class="text-lg font-bold text-indigo-700">${p.title}</h3>
        <p class="text-sm text-gray-600">
          Platform: ${["LeetCode", "CodeChef", "HackerRank"][p.platform]} | 
          Skill: ${["Easy", "Medium", "Hard"][p.skill]} |
          Topics: ${getTopics(p)}
        </p>
      </div>
    `).join("");
  
    function getTopics(p) {
      return ["Arrays", "Dynamic Programming", "Recursion", "Sorting", "Graphs", "Strings"]
        .filter(topic => p[topic])
        .join(", ");
    }
  });