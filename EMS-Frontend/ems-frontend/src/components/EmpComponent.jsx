import React, { useEffect, useState } from 'react'
import { createEmp, getEmp, updateEmp } from '../service/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmpComponent = () => {

    const [firstname, setFirstName] = useState('');
    const [lastname, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const { id } = useParams();

    const [errors, setErrors] = useState({
        firstname: '',
        lastname: '',
        email: ''
    })

    const navigator = useNavigate();

    useEffect(() => {

        if (id) {
            getEmp(id).then((response) => {
                setFirstName(response.data.firstname);
                setLastName(response.data.lastname);
                setEmail(response.data.email);
            }).catch(error => {
                console.error(error);
            })
        }
    }, [])

    function saveOrUpdateEmp(e) {
        e.preventDefault();

        if (validateForm()) {
            const emp = { firstname, lastname, email };
            console.log(emp);

            if (id) {
                updateEmp(id, emp).then((response) => {
                    console.log(response.data);
                    navigator('/employees');
                }).catch(error => {
                    console.error(error);
                })
            } else {
                createEmp(emp).then((response) => {
                    console.log(response.data);
                    navigator('/employees');
                }).catch(error => {
                    console.error(error);
                });
            }
        }
    }

    function validateForm() {
        let valid = true;

        const errorsCopy = { ...errors }

        if (firstname.trim()) {
            errorsCopy.firstname = '';
        } else {
            errorsCopy.firstname = 'First name is required';
            valid = false;
        }

        if (lastname.trim()) {
            errorsCopy.lastname = '';
        } else {
            errorsCopy.lastname = 'Last name is required';
            valid = false;
        }

        if (email.trim()) {
            errorsCopy.email = '';
        } else {
            errorsCopy.email = 'Email is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Employee</h2>
        } else {
            return <h2 className='text-center'>Add Employee</h2>
        }
    }

    return (
        <div className='container'>
            <br /><br />
            <div className="row">
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    {
                        pageTitle()
                    }
                    <div className='card-body'>
                        <form>
                            <div className="form-group mb-2">
                                <label className='form-label'>First Name : </label>
                                <input
                                    type='text'
                                    placeholder='Enter first name'
                                    name='firstname'
                                    value={firstname}
                                    className={`form-control ${errors.firstname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setFirstName(e.target.value)}
                                >
                                </input>
                                {errors.firstname && <div className='invalid-feedback'>{errors.firstname}</div>}
                            </div>

                            <div className="form-group mb-2">
                                <label className='form-label'>Last Name : </label>
                                <input
                                    type='text'
                                    placeholder='Enter last name'
                                    name='lastname'
                                    value={lastname}
                                    className={`form-control ${errors.lastname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setLastName(e.target.value)}
                                >
                                </input>
                                {errors.lastname && <div className='invalid-feedback'>{errors.lastname}</div>}
                            </div>

                            <div className="form-group mb-2">
                                <label className='form-label'>Email : </label>
                                <input
                                    type='text'
                                    placeholder='Enter email'
                                    name='email'
                                    value={email}
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    onChange={(e) => setEmail(e.target.value)}
                                >
                                </input>
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>

                            <button className='btn btn-success' onClick={saveOrUpdateEmp}>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmpComponent
