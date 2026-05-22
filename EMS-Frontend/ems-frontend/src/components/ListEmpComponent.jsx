import React, { useEffect, useState } from 'react'
import { deleteEmp, listEmployees } from '../service/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmpComponent = () => {

  const [employees, setEmployees] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    getAllEmp();
  }, []);

  function getAllEmp() {
    listEmployees().then(response => {
      setEmployees(response.data);
    }).catch(error => {
      console.log(error);
    })
  }

  function addNewEmp() {
    navigator('/add-emp')
  }

  function updateEmp(id) {
    navigator(`/edit-emp/${id}`)
  }

  function removeEmp(id) {
    console.log(id);
    deleteEmp(id).then((response) => {
      getAllEmp();
    }).catch(error => {
      console.error(error);
    })
  }

  return (
    <div className='container'>
      <h2 className='text-center'>List of Employees</h2>
      <button className='btn btn-primary mb-2' onClick={addNewEmp}>Add Employee</button>
      <table className='table table-striped table-border'>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email-Id</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {
            employees.map(employee =>
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstname}</td>
                <td>{employee.lastname}</td>
                <td>{employee.email}</td>
                <td>
                  <button className='btn btn-info' onClick={() => updateEmp(employee.id)}>Update</button>
                  <button className='btn btn-danger' onClick={() => removeEmp(employee.id)}
                    style={{ marginLeft: '10px' }}
                  >Delete</button>
                </td>
              </tr>
            )
          }
        </tbody>
      </table>
    </div>
  )
}

export default ListEmpComponent
