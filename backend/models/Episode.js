import { DataTypes } from 'sequelize';

export default (sequelize) => {
  return sequelize.define('Episode', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    episodeNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: DataTypes.TEXT,
    speaker: {
      type: DataTypes.STRING,
      defaultValue: 'Ustadz Usamah Faisol Mahri hafizhahullah'
    },
    duration: {
      type: DataTypes.STRING,
      defaultValue: '00:00'
    },
    videoFile: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    thumbnailUrl: DataTypes.STRING,
    tags: {
      type: DataTypes.JSON,
      defaultValue: ['Kajian', 'Muslimah']
    },
    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    updatedAt: DataTypes.DATE
  }, {
    timestamps: true,
    underscored: false
  });
};
