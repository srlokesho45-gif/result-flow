const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

const isAuth = (req, res, next) => {
  if (req.session.isAdmin) return next();
  res.redirect('/admin/login');
};

router.get('/login', (req, res) => {
  res.render('admin/login', { error: null });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    req.session.isAdmin = true;
    res.redirect('/admin/dashboard');
  } else {
    res.render('admin/login', { error: 'Invalid credentials' });
  }
});

router.get('/dashboard', isAuth, async (req, res) => {
  const students = await Student.find();
  res.render('admin/dashboard', { students });
});

router.post('/add', isAuth, async (req, res) => {
  const { rollNumber, name, math, science, english, history, computer } = req.body;
  await Student.create({
    rollNumber,
    name,
    marks: { math, science, english, history, computer }
  });
  res.redirect('/admin/dashboard');
});

router.post('/delete/:id', isAuth, async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/admin/dashboard');
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

module.exports = router;