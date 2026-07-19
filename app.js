const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
// 'database' matches the service name in our docker-compose.yml
const url = 'mongodb://database:27017'; 
const client = new MongoClient(url);

app.get('/', async (req, res) => {
  await client.connect();
  const db = client.db('testdb');
  const counter = db.collection('counter');
  
  const result = await counter.findOneAndUpdate(
    { name: 'hits' },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: 'after' }
  );
  
  res.send(`Hello from Node.js!Visitor Count: ${result.count}`);
});

app.listen(3000, () => console.log('App running on port 3000'));
