import http from 'node:http';

import { jsonHandler } from './middlewares/json-handler.js';
import { routeHandler } from './middlewares/route-handler.js';

async function listener(req, res) {
  await jsonHandler(req, res);
  routeHandler(req, res);
}

http.createServer(listener).listen(3456);
