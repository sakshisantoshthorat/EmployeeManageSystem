package com.example.EmpManageSystem.mapper;

import com.example.EmpManageSystem.dto.EmployeeDto;
import com.example.EmpManageSystem.entity.Employee;

public class EmployeeMapper {
    public static EmployeeDto mapToEmpDto(Employee employee){
        return new EmployeeDto(
                employee.getId(),
                employee.getFirstname(),
                employee.getLastname(),
                employee.getEmail()
        );
    }

    public static Employee mapToEmp(EmployeeDto employeeDto){
        return new Employee(
                employeeDto.getId(),
                employeeDto.getFirstname(),
                employeeDto.getLastname(),
                employeeDto.getEmail()
        );
    }
}
