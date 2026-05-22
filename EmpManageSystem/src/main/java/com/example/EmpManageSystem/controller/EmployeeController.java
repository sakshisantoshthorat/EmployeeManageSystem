package com.example.EmpManageSystem.controller;

import com.example.EmpManageSystem.dto.EmployeeDto;
import com.example.EmpManageSystem.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private EmployeeService employeeService;

    //build an emp REST API
    @PostMapping
    public ResponseEntity<EmployeeDto> createEmp(@RequestBody EmployeeDto employeeDto){
        EmployeeDto savedEmp = employeeService.createEmp(employeeDto);
        return new ResponseEntity<>(savedEmp, HttpStatus.CREATED);
    }

    //build getEmp REST api
    @GetMapping("{id}")
    public ResponseEntity<EmployeeDto> getEmpById(@PathVariable("id") long empId){
        EmployeeDto employeeDto = employeeService.getEmpById(empId);
        return ResponseEntity.ok(employeeDto);
    }

    //build getAllEmp REST api
    @GetMapping
    public ResponseEntity<List<EmployeeDto>> getAllEmp(){
        List<EmployeeDto> employees = employeeService.getAllEmp();
        return ResponseEntity.ok(employees);
    }

    //build update emp REST API
    @PutMapping("{id}")
    public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") long empId,
                                                      @RequestBody EmployeeDto updatedEmpInfo){
        EmployeeDto employeeDto = employeeService.updateEmp(empId,updatedEmpInfo);
        return ResponseEntity.ok(employeeDto);
    }

    //build delete emp REST API
    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteEmp(@PathVariable("id") long empId){
        employeeService.deleteEmp(empId);
        return ResponseEntity.ok("Employee deleted successfully!");
    }
}
