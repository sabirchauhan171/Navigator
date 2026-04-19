import React from 'react';

function EmployeeRow({ employee, onEdit, onDelete }) {
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <strong style={{ color: 'var(--text-main)', fontSize: '1rem' }}>
            {employee.name}
          </strong>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            {employee.role}
          </span>
        </div>
      </td>
      <td>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.9rem' }}>{employee.email}</span>
          {employee.phone && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              {employee.phone}
            </span>
          )}
        </div>
      </td>
      <td>
        <span className={`badge ${employee.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
          {employee.status}
        </span>
      </td>
      <td>
        <div style={{ display: 'flex' }}>
          <button
            onClick={() => onEdit(employee)}
            className="btn btn-edit"
            aria-label={`Edit ${employee.name}`}
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(employee.id)}
            className="btn btn-danger"
            aria-label={`Delete ${employee.name}`}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default EmployeeRow;
