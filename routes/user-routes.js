const router = require('express').Router();
const { randomUUID } = require('crypto');
const { User, Animal } = require('../models');
const explain = require('../config/messages.js');

// create
router.post('/create', (req, res) => {
  const { email, username, password } = req.body;

  User.create({
    email,
    username,
    password,
    uuid: randomUUID(),
  })
    .then((results) => res.json({ msg: results.username, status: 201 }))
    .catch((err) => res.json({ msg: `Something went wrong: ${explain(err)}.`, status: 500 }));
});

// login
router.post('/login', (req, res) => {
  // expects {"username":"username-here", "password":"password-here"}
  User.findOne({
    where: { username: String(req.body.username) },
  })
    .then((user) => {
      if (!user) {
        return res.json({ msg: 'User does not exist!', status: 404 });
      }
      if (!User.validPassword(String(req.body.password), user.password)) {
        return res.json({ msg: 'Username OR Password not valid.', status: 400 });
      }
      // SENDS TOKEN TO FRONTEND, WHERE IT CAN BE SAVED IN LOCALSTORAGE
      return res.json({
        accessToken: User.generateAccessToken(user),
        uuid: user.uuid,
        username: user.username,
        status: 200,
      });
    })
    .catch((err) => res.json({ msg: `Something went wrong: ${explain(err)}.`, status: 500 }));
});

// logout
// The browser forgets its token, so there is nothing to undo on the server.
router.post('/logout', (req, res) => res.json({ msg: 'Logout successful.', status: 204 }));

// Users can only see their own animals.
const findAnimals = (req, extra) => {
  if (req.params.username !== req.user.username) return Promise.resolve([]);
  return Animal.findAll({ where: { UserUuid: req.user.uuid, ...extra } });
};

// get user / animals
router.post('/:username/animals', User.authenticateToken, (req, res) => {
  findAnimals(req)
    .then((animals) => res.json({ msg: animals, status: 200 }))
    .catch((err) => res.json({ msg: `Something went wrong: ${explain(err)}.`, status: 404 }));
});

// get user / animal
router.post('/:username/:animal', User.authenticateToken, (req, res) => {
  findAnimals(req, { name: req.params.animal })
    .then((animals) => {
      if (animals.length === 0) return res.json({ msg: 'No animals!', status: 404 });
      return res.json({ msg: animals, status: 200 });
    })
    .catch((err) => res.json({ msg: `Something went wrong: ${explain(err)}.`, status: 404 }));
});

module.exports = router;
