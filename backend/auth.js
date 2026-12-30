import jwt from 'jsonwebtoken';

export const sign = (u) =>
  jwt.sign({ name: u.name, email: u.email, admin: u.admin }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

export const auth = (adminOnly) => (req, res, next) => {
  try {
    req.user = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Please log in again.' });
  }
  if (adminOnly && !req.user.admin) return res.status(403).json({ message: 'Admin only.' });
  next();
};
