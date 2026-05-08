import db from '../config/database.js';
import UserModel from './User.js';
import EpisodeModel from './Episode.js';

db.models = db.models || {};
db.models.User = UserModel(db);
db.models.Episode = EpisodeModel(db);

export default db;
