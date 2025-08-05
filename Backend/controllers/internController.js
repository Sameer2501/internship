let interns = [];

export const getInterns = (req, res) => {
  res.json(interns);
};

export const addIntern = (req, res) => {
  const { name, referralCode, donations } = req.body;
  interns.push({ name, referralCode, donations });
  res.status(201).json({ message: 'Intern added successfully' });
};
