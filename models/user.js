const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    uuid: {
      allowNull: false,
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [0, 32],
        noSpecials: (val) => {
          const canContain = RegExp('^[a-zA-Z0-9_]*$');
          if (!canContain.test(val)) {
            throw new Error('Username can\'t contain special characters.');
          }
          return true;
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  User.validPassword = (pw1, pw2) => bcrypt.compareSync(pw1, pw2);

  // The browser can read what's in a token, so it only holds the user's id and name.
  User.generateAccessToken = (user) => jwt.sign(
    { uuid: user.uuid, username: user.username },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '24h' },
  );

  User.authenticateToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token || token === 'null') {
      return res.sendStatus(401);
    }
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, { algorithms: ['HS256'] }, (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      req.user = user;
      return next();
    });
  };

  User.addHook('beforeCreate', (user) => {
    user.password = bcrypt.hashSync(user.password, bcrypt.genSaltSync(10));
  });

  User.associate = (models) => {
    User.hasMany(models.Animal, {
      onDelete: 'cascade',
    });
  };

  return User;
};
