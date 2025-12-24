const users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@clinic.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed 'password'
    role: "admin"
  },
  {
    id: 2,
    name: "Doctor User",
    email: "doctor@clinic.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed 'password'
    role: "doctor"
  },
  {
    id: 3,
    name: "Receptionist User",
    email: "receptionist@clinic.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed 'password'
    role: "receptionist"
  },
  {
    id: 4,
    name: "Patient User",
    email: "patient@clinic.com",
    password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // hashed 'password'
    role: "patient"
  }
];

module.exports = users;
