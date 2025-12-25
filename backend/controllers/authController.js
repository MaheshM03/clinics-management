const users = []; // in-memory storage

exports.register = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = {
    id: Date.now(),
    name,
    email,
    password,
    role: role || "patient"
  };

  users.push(user);

  res.json({
    message: "Registered successfully",
    user: { id: user.id, email, role: user.role }
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  });
};
