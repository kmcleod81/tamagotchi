const Sequelize = require('sequelize');
const config = require('../config/config.js');

const sequelize = new Sequelize(config.database, config.username, config.password, config);

const db = {
  Animal: require('./animal.js')(sequelize, Sequelize.DataTypes),
  User: require('./user.js')(sequelize, Sequelize.DataTypes),
};

db.Animal.associate(db);
db.User.associate(db);

// Creates the tables the first time the app runs.
let ready;
db.prepare = () => {
  if (!ready) {
    ready = sequelize.sync().catch((err) => {
      ready = null; // try again on the next request
      throw err;
    });
  }
  return ready;
};

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
