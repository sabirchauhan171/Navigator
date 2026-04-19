import { useState, useEffect } from 'react';
import DashboardSummary from './components/DashboardSummary';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees');
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [currentEmployee, setCurrentEmployee] = useState(null);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const handleSaveEmployee = (employeeData) => {
    if (currentEmployee) {
      setEmployees(employees.map((emp) => 
        emp.id === currentEmployee.id ? { ...emp, ...employeeData } : emp
      ));
      setCurrentEmployee(null);
    } else {
      const newEmployee = {
        ...employeeData,
        id: Date.now().toString(),
      };
      setEmployees([...employees, newEmployee]);
    }
  };

  const handleStartEdit = (employee) => {
    setCurrentEmployee(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
      if (currentEmployee && currentEmployee.id === id) {
        setCurrentEmployee(null);
      }
    }
  };

  const handleCancelEdit = () => {
    setCurrentEmployee(null);
  };

  return (
    <div className="container">
      <header>
        <h1>Employee Management System</h1>
        <p>A simple offline application for managing staff records</p>
      </header>

      <div className="main-content">
        <aside>
          <DashboardSummary employees={employees} />
          <EmployeeForm 
            currentEmployee={currentEmployee}
            onSave={handleSaveEmployee}
            onCancel={handleCancelEdit}
          />
        </aside>

        <main>
          <EmployeeList 
            employees={employees}
            onEdit={handleStartEdit}
            onDelete={handleDeleteEmployee}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
