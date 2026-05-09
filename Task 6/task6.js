const searchBtn = document.getElementById('searchBtn');
const usernameInput = document.getElementById('usernameInput');
const profileDisplay = document.getElementById('profileDisplay');
const statusMessage = document.getElementById('statusMessage');

searchBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if (username) {
    fetchGitHubUser(username);
  }
});

async function fetchGitHubUser(username) {
  // 1. Loading State
  statusMessage.textContent = "Loading...";
  profileDisplay.innerHTML = "";
  
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    
    // 2. Error Handling (e.g., 404 Not Found)
    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();
    displayUser(data);
    statusMessage.textContent = ""; 
    
  } catch (error) {
    statusMessage.textContent = `Error: ${error.message}`;
    profileDisplay.innerHTML = "";
  }
}

function displayUser(user) {
  // 3. Display Data Dynamically
  profileDisplay.innerHTML = `
    <div class="card">
      <img src="${user.avatar_url}" alt="${user.login}" width="100">
      <h2>${user.name || user.login}</h2>
      <p>${user.bio || "No bio available"}</p>
      <ul>
        <li><strong>Followers:</strong> ${user.followers}</li>
        <li><strong>Following:</strong> ${user.following}</li>
        <li><strong>Repos:</strong> ${user.public_repos}</li>
      </ul>
      <a href="${user.html_url}" target="_blank">View Profile</a>
    </div>
  `;
}