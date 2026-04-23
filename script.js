const projectsDiv = document.getElementById("github-projects");

async function fetchProjects() {
  try {
    projectsDiv.innerHTML = "Loading...";

    const response = await fetch("https://api.github.com/users/adamss1-del/repos");

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    projectsDiv.innerHTML = "";

    data.slice(0, 5).forEach(repo => {
      const project = document.createElement("div");

      project.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description"}</p>
        <p>⭐ Stars: ${repo.stargazers_count}</p>
        <p>Language: ${repo.language}</p>
      `;

      projectsDiv.appendChild(project);
    });

  } catch (error) {
    projectsDiv.innerHTML = "Error loading projects.";
    console.error(error);
  }
}

fetchProjects();