// 📦 Handles form submission and saves ML input to localStorage
function handleSubmit(event) {
    event.preventDefault();
  
    const platform = document.getElementById("platform").value;
    const topics = Array.from(document.getElementById("topics").selectedOptions).map(opt => opt.value);
    const skill = document.getElementById("skill").value;
  
    const platformMap = { "LeetCode": 0, "CodeChef": 1, "HackerRank": 2 };
    const topicFlags = {
      "Arrays": 0, "Dynamic Programming": 0, "Recursion": 0,
      "Sorting": 0, "Graphs": 0, "Strings": 0
    };
    topics.forEach(t => topicFlags[t] = 1);
  
    const inputVector = [
      platformMap[platform],
      topicFlags["Arrays"],
      topicFlags["Dynamic Programming"],
      topicFlags["Recursion"],
      topicFlags["Sorting"],
      topicFlags["Graphs"],
      topicFlags["Strings"],
      parseInt(skill) - 1
    ];
  
    localStorage.setItem("mlInput", JSON.stringify(inputVector));
    window.location.href = "results.html";
  }