const {createClient } = require('redis');

// it connects redis database(i.e. InMemory database)
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: 12868
    }
});

module.exports = redisClient;