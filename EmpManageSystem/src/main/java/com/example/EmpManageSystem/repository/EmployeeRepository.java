package com.example.EmpManageSystem.repository;

import com.example.EmpManageSystem.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {
}
