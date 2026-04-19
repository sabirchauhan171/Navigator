import React from 'react';

function DashboardSummary({ employees }) {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'Active').length;
  const inactiveEmployees = totalEmployees - activeEmployees;

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <span className="summary-label">Total Employees</span>
        <span className="summary-value">{totalEmployees}</span>
      </div>
      
      <div className="summary-card">
        <span className="summary-label">Active Staff</span>
        <span className="summary-value">{activeEmployees}</span>
      </div>
    </div>
  );
}

export default DashboardSummary;
