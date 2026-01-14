
import { Sequelize } from "sequelize";

const db = new Sequelize('proyekkel7', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

export default db;