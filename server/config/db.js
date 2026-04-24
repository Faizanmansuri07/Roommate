  import { Sequelize } from "sequelize";
  import 'dotenv/config';

  const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
      host: process.env.DB_HOST,
      dialect: process.env.DB_DIALECT,
      logging: false,
    }
  );

  // connect function
  export const connectDB = async () => {
    try {
      await sequelize.authenticate();
      console.log("DB connected");

      await sequelize.sync(); // creates tables
      console.log("Tables synced");
    } catch (error) {
      console.error(" DB Error:", error);
    }
  };

  export default sequelize;