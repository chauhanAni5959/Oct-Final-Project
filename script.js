const employeeForm = document.getElementById('employee-form');
const employeeList = document.getElementById('employee-list');
const messageDiv = document.getElementById('message');

let employees = [];
let nextId = 1;

// Utility to render the employee list
function renderEmployees() {
  employeeList.innerHTML = '';
  if (employees.length === 0) {
    employeeList.innerHTML = '<p class="empty-msg">You have 0 Employees.</p>';
    return;
  }
  employees.forEach((emp, idx) => {
    const empDiv = document.createElement('div');
    empDiv.className = 'employee-block';
    empDiv.innerHTML = `
      <div class="employee-info">
        <span>${idx + 1}. Name : ${emp.name}</span>
        <span>Profession: ${emp.profession}</span>
        <span>Age:${emp.age}</span>
      </div>
      <button class="delete-btn" data-id="${emp.id}">Delete User</button>
    `;
    employeeList.appendChild(empDiv);
  });
}

// Utility to show feedback messages
function showMessage(msg, type) {
  messageDiv.textContent = msg;
  messageDiv.className = type;
}

// Handler for Add User
employeeForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const profession = document.getElementById('profession').value.trim();
  const age = document.getElementById('age').value.trim();

  // Validation
  if (!name || !profession || !age) {
    showMessage('Error : Please Make sure All the fields are filled before adding in an employee !', 'error');
    return;
  }

  // Add employee
  const employee = {
    id: nextId++,
    name,
    profession,
    age: Number(age)
  };
  employees.push(employee);

  // Reset form and feedback
  employeeForm.reset();
  showMessage('Success : Employee Added!', 'success');
  renderEmployees();
});

// Handler for Delete User (using event delegation)
employeeList.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.getAttribute('data-id'));
    employees = employees.filter(emp => emp.id !== id);
    showMessage('', ''); // Clear any message
    renderEmployees();
  }
});

// Initial UI
renderEmployees();
showMessage('', '');
