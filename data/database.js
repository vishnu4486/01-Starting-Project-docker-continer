import { MongoClient } from 'mongodb';

const connectionProtocol =
  process.env.MONGODB_CONNECTION_PROTOCOL || 'mongodb+srv';
const clusterAddress = "cluster0.jc0wcdd.mongodb.net";
const dbUser = process.env.MONGODB_USERNAME || "vishnubiradar2035_db_user";
const dbPassword = process.env.MONGODB_PASSWORD || "AET3rOCaP5udOvOg";
const dbName = process.env.MONGODB_DB_NAME || "gha-demo";

const uri = `${connectionProtocol}://${dbUser}:${dbPassword}@${clusterAddress}/?retryWrites=true&w=majority`;
const client = new MongoClient(uri);

console.log('Trying to connect to db');

try {
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  console.log('Connected successfully to server');
} catch (error) {
  console.log('Connection failed.');
  await client.close();
  console.log('Connection closed.');
  process.exit(1);
}

const database = client.db(dbName);

export default database;
