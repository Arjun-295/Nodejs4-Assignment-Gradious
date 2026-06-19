const express = require("express");
const app = express();

const PORT = 3000;

// Employee Data
const employees = [
  {
    name: "Aghil",
    age: 20,
    salary: 50000,
    department: "development",
    city: "Hyderabad",
  },
  {
    name: "Babu",
    age: 25,
    salary: 60000,
    department: "marketing",
    city: "Delhi",
  },
  {
    name: "Babu",
    age: 25,
    salary: 60000,
    department: "marketing",
    city: "Pune",
  },
  {
    name: "Chaitanya",
    age: 30,
    salary: 70000,
    department: "sales",
    city: "Mumbai",
  },
  {
    name: "Divya",
    age: 28,
    salary: 55000,
    department: "development",
    city: "Bangalore",
  },
  {
    name: "Eesha",
    age: 22,
    salary: 48000,
    department: "hr",
    city: "Chennai",
  },
  {
    name: "Farhan",
    age: 27,
    salary: 62000,
    department: "marketing",
    city: "Hyderabad",
  },
  {
    name: "Gaurav",
    age: 32,
    salary: 72000,
    department: "sales",
    city: "Delhi",
  },
  {
    name: "Harini",
    age: 29,
    salary: 53000,
    department: "development",
    city: "Pune",
  },
  {
    name: "Ishita",
    age: 24,
    salary: 49000,
    department: "hr",
    city: "Mumbai",
  },
  {
    name: "Jatin",
    age: 31,
    salary: 71000,
    department: "sales",
    city: "Bangalore",
  },
  {
    name: "Kritika",
    age: 26,
    salary: 59000,
    department: "development",
    city: "Chennai",
  },
  {
    name: "Lalita",
    age: 23,
    salary: 54000,
    department: "marketing",
    city: "Hyderabad",
  },
  {
    name: "Manan",
    age: 33,
    salary: 73000,
    department: "sales",
    city: "Delhi",
  },
  {
    name: "Neha",
    age: 21,
    salary: 47000,
    department: "hr",
    city: "Pune",
  },
  {
    name: "Omkar",
    age: 30,
    salary: 70000,
    department: "marketing",
    city: "Mumbai",
  },
  {
    name: "Priyanka",
    age: 28,
    salary: 56000,
    department: "development",
    city: "Bangalore",
  },
  {
    name: "Rajesh",
    age: 22,
    salary: 50000,
    department: "hr",
    city: "Chennai",
  },
];

app.get("/api/employees", (req, res) => {
  const city = req.query.city;

  let result = employees.map((emp) => ({
    ...emp,
    tier: emp.salary > 50000 ? 1 : 2,
  }));

  if (city) {
    result = result.filter(
      (emp) => emp.city.toLowerCase() === city.toLowerCase()
    );
  }

  res.status(200).json(result);
});
app.get("/api/employees/salary/total", (req, res) => {
  const city = req.query.city;

  let filteredEmployees = employees;
  if (city) {
    filteredEmployees = employees.filter(
      (emp) => emp.city.toLowerCase() === city.toLowerCase()
    );
  }

  const totalSalary = filteredEmployees.reduce((sum, emp) => sum + emp.salary, 0);

  res.status(200).json({
    totalSalary,
  });
});
app.get("/api/employees/salary/tier1", (req, res) => {
  const totalSalary = employees
    .filter((emp) => emp.salary > 50000)
    .reduce((sum, emp) => sum + emp.salary, 0);

  res.status(200).json({
    totalSalary,
  });
});
module.exports = app;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
