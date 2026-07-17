const config = require('./src/config/env');

const app = require('./src/server');
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});