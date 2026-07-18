import config from './src/config/env.ts';
import app from './src/server.ts';

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});