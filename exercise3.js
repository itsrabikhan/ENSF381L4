// API URL
const API_URL = "https://69a2173cbe843d692bd0c63e.mockapi.io/users_api";

// dom elements
const userGrid = document.getElementById('userGrid');
const viewToggleBtn = document.getElementById('viewToggleBtn');
const deleteIdInput = document.getElementById('deleteIdInput');
const deleteBtn = document.getElementById('deleteBtn');
const sortByGroupBtn = document.getElementById('sortByGroupBtn');
const sortByIdBtn = document.getElementById('sortByIdBtn');

// users array
let users = [];

// render function
function render(userArray) {
  userGrid.innerHTML = userArray.map(user => `
    <article class="user-card">
      <h3>${user.first_name ?? ""}</h3>
      <p>first_name: ${user.first_name ?? ""}</p>
      <p>user_group: ${user.user_group ?? ""}</p>
      <p>id: ${user.id ?? ""}</p>
    </article>
  `).join('');
}

// fetch data from API
async function retrieveData() {
  try {
    const response = await fetch(API_URL);
    users = await response.json();
    console.log(users);
    render(users);
  } catch (error) {
    console.error("Failed to fetch users:", error);
  }
}

// toggle view
viewToggleBtn.addEventListener('click', () => {
  if (userGrid.classList.contains('grid-view')) {
    userGrid.classList.remove('grid-view');
    userGrid.classList.add('list-view');
  } else {
    userGrid.classList.remove('list-view');
    userGrid.classList.add('grid-view');
  }
});

// sort by group
sortByGroupBtn.addEventListener('click', () => {
  users.sort((a, b) => a.user_group - b.user_group);
  render(users);
});

// sort by ID
sortByIdBtn.addEventListener('click', () => {
  users.sort((a, b) => Number(a.id) - Number(b.id));
  render(users);
});

// delete user by ID
deleteBtn.addEventListener('click', async () => {
  const id = deleteIdInput.value.trim();

  if (!id) {
    console.error("No ID entered.");
    return;
  }

  const userExists = users.find(user => user.id === id);
  if (!userExists) {
    console.error(`No user found with ID: ${id}`);
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      console.error("API deletion failed for ID:", id);
      return;
    }
    users = users.filter(user => user.id !== id);
    render(users);
    deleteIdInput.value = '';
  } catch (error) {
    console.error("Error deleting user:", error);
  }
});

// run load data function on start
retrieveData();
