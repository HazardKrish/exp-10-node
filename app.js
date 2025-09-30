const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = [
    { id: '101', name: 'Krish Patel' },
    { id: '102', name: 'Madam Curie' }
];

function showMenu() {
  console.log('\n--- Employee Management System ---');
  console.log('1. Add a new employee');
  console.log('2. List all employees');
  console.log('3. Remove an employee');
  console.log('4. Exit');
  console.log('--------------------------------');

  rl.question('Please choose an option (1-4): ', (choice) => {
    switch (choice.trim()) {
      case '1':
        addEmployee();
        break;
      case '2':
        listEmployees();
        break;
      case '3':
        removeEmployee();
        break;
      case '4':
        console.log('Goodbye! 👋');
        rl.close();
        break;
      default:
        console.log('Invalid option. Please enter a number between 1 and 4.');
        showMenu();
        break;
    }
  });
}

function addEmployee() {
  rl.question('Enter employee ID: ', (id) => {
    if (employees.find(emp => emp.id === id)) {
      console.log(`❌ Error: An employee with ID '${id}' already exists.`);
      showMenu();
      return;
    }

    rl.question('Enter employee name: ', (name) => {
      employees.push({ id, name });
      console.log(`✅ Employee '${name}' with ID '${id}' added successfully!`);
      showMenu();
    });
  });
}

function listEmployees() {
  if (employees.length === 0) {
    console.log('No employees found. The list is empty.');
  } else {
    console.log('\n--- List of All Employees ---');
    employees.forEach(emp => {
      console.log(`ID: ${emp.id}, Name: ${emp.name}`);
    });
    console.log('-----------------------------');
  }
  showMenu();
}

function removeEmployee() {
  rl.question('Enter the ID of the employee to remove: ', (idToRemove) => {
    const initialLength = employees.length;
    employees = employees.filter(emp => emp.id !== idToRemove);

    if (employees.length === initialLength) {
      console.log(`❌ No employee found with ID '${idToRemove}'.`);
    } else {
      console.log(`🗑️ Employee with ID '${idToRemove}' has been removed.`);
    }
    showMenu();
  });
}

console.log('Welcome to the Employee CLI!');
showMenu();
