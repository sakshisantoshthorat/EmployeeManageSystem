package com.example.EmpManageSystem.service.impl;

import com.example.EmpManageSystem.dto.EmployeeDto;
import com.example.EmpManageSystem.entity.Employee;
import com.example.EmpManageSystem.exception.ResourceNotFoundException;
import com.example.EmpManageSystem.mapper.EmployeeMapper;
import com.example.EmpManageSystem.repository.EmployeeRepository;
import com.example.EmpManageSystem.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private EmployeeRepository employeeRepository;

    @Override
    public EmployeeDto createEmp(EmployeeDto employeeDto) {

        Employee employee = EmployeeMapper.mapToEmp(employeeDto);
        Employee savedEmp = employeeRepository.save(employee);

        return EmployeeMapper.mapToEmpDto(savedEmp);
    }

    @Override
    public EmployeeDto getEmpById(long empId) {
        Employee employee = employeeRepository.findById(empId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee is not exist with a given id : "+ empId));
        return EmployeeMapper.mapToEmpDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmp() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream().map((employee)-> EmployeeMapper.mapToEmpDto(employee))
                .toList();
    }

    @Override
    public EmployeeDto updateEmp(long empId, EmployeeDto updatedEmpDetails) {
        Employee employee = employeeRepository.findById(empId).orElseThrow(
                ()->new ResourceNotFoundException("Employee not exist with given ID : "+ empId)
        );
        employee.setFirstname(updatedEmpDetails.getFirstname());
        employee.setLastname(updatedEmpDetails.getLastname());
        employee.setEmail(updatedEmpDetails.getEmail());
        Employee updateEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmpDto(updateEmployee);
    }

    @Override
    public void deleteEmp(long empId) {
        Employee employee = employeeRepository.findById(empId).orElseThrow(
                ()->new ResourceNotFoundException("Employee not exist with given ID : "+ empId)
        );

        employeeRepository.deleteById(empId);
    }
}
