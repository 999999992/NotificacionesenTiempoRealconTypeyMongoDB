const { EntitySchema } = require('typeorm');

const UserEntity = new EntitySchema({
  name: 'User',
  collection: 'users',
  columns: {
    id: {
      primary: true,
      type: 'objectId',
      generated: true,
    },
    username: {
      type: 'string',
      unique: true,
      nullable: false,
    },
    email: {
      type: 'string',
      unique: true,
      nullable: false,
    },
    password: {
      type: 'string',
      nullable: false,
    },
    isOnline: {
      type: 'boolean',
      default: false,
    },
    createdAt: {
      type: 'date',
      createDate: true,
    },
    updatedAt: {
      type: 'date',
      updateDate: true,
    },
  },
});

module.exports = { UserEntity };