const router = require('express').Router();
const { Animal, User } = require('../models');
const explain = require('../config/messages.js');

// Every animal request needs a login.
router.use(User.authenticateToken);

// Users can only see and change their own animals.
const findOwn = async (req, uuid) => {
  const animal = await Animal.findOne({
    where: { uuid: String(uuid), UserUuid: req.user.uuid },
  });
  if (!animal) {
    const err = new Error('animal not found');
    err.expose = true;
    throw err;
  }
  return animal;
};

const fail = (res, status) => (err) => res.json({ msg: `Something went wrong: ${explain(err)}.`, status });

// get one animal by id
router.get('/:id', (req, res) => {
  findOwn(req, req.params.id)
    .then((result) => res.json({ msg: result, status: 200 }))
    .catch(fail(res, 404));
});

// create
router.post('/create', (req, res) => {
  // user clicks "CREATE" > post req is sent here with the following json
  // {"name": "animals name", "difficulty": "chosen difficulty here", "species": "chosen species here"}
  const { name, difficulty, species } = req.body;
  const obj = Animal.generateInitialStats(name, req.user.uuid, difficulty, species);

  Animal.create(obj)
    .then((result) => res.json({ msg: `${result.name} created successfully!`, status: 201 }))
    .catch(fail(res, 400));
});

// update an individual stat from user input
router.put('/update', (req, res) => {
  // the following code presumes the actions will share the attribute name of the animal
  // user clicks "FEED" > put req is sent here with the following json
  // {"uuid": "animals-uuid-here", "action": "hunger"}
  const { uuid, action } = req.body;

  findOwn(req, uuid)
    .then((animal) => {
      if (!Animal.legalActions(action)) {
        const err = new Error('Invalid Action!');
        err.expose = true;
        throw err;
      }
      return animal.update(Animal.updateStat(animal.difficulty, animal[action], action, true));
    })
    .then((result) => res.json({ msg: `Successfully updated ${result.name}. ${action} is now ${result[action]}`, status: 202 }))
    .catch(fail(res, 400));
});

// update multiple stats from frontend clock
router.put('/clock', (req, res) => {
  findOwn(req, req.body.uuid)
    .then(async (animal) => animal.update(await Animal.updateStats(animal)))
    .then((result) => res.json({ msg: result, status: 202 }))
    .catch(fail(res, 500));
});

// update name
router.put('/rename', (req, res) => {
  // {"uuid": "animals-uuid-here", "name": "animals new name here"}
  const { name, uuid } = req.body;

  findOwn(req, uuid)
    .then((animal) => animal.update({ name }))
    .then((result) => res.json({ msg: result, status: 202 }))
    .catch(fail(res, 400));
});

// delete
router.delete('/delete', (req, res) => {
  findOwn(req, req.body.uuid)
    .then((animal) => animal.destroy())
    .then((result) => res.json({ msg: `Successfully deleted ${result.name}!`, status: 202 }))
    .catch(fail(res, 500));
});

module.exports = router;
