const { ValidationError } = require('sequelize');

// Explains problems with what the user typed. Anything else is logged here
// and kept private, because it can include details about the database.
module.exports = (err) => {
  if (err instanceof ValidationError) return err.errors[0]?.message || err.message;
  if (err.expose) return err.message;
  console.error(err);
  return 'please try again';
};
