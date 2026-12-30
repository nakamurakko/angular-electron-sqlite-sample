// https://typeorm.io/#quick-start
import { DataSource } from 'typeorm';

import { User } from './entities/user';

export const AppDataSource: DataSource = new DataSource({
  type: "better-sqlite3",
  database: "database.sqlite",
  synchronize: true,
  logging: false,
  entities: [User],
  migrations: [],
  subscribers: [],
});
