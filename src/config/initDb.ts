import db from './connectDb';

export const createUsersTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `;

  try {
    await db.query(sql);
    console.log('Users table checked/created.');
  } catch (err) {
    console.error('Failed to create users table:', err);
    throw err;
  }
};
