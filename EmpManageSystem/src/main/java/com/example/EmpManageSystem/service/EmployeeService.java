package com.example.EmpManageSystem.service;

import com.example.EmpManageSystem.dto.EmployeeDto;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmp(EmployeeDto employeeDto);

    EmployeeDto getEmpById(long empId);

    List<EmployeeDto> getAllEmp();

    EmployeeDto updateEmp(long empId,EmployeeDto updatedEmpDetails);

    void deleteEmp(long empId);
}
