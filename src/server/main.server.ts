import { provideModuleMap } from '@nguniversal/module-map-ngfactory-loader';
import * as path from 'path';
import * as express from 'express';
import { ngExpressEngine } from '@nguniversal/express-engine';
import {createProxyServer} from 'http-proxy';
import { enableProdMode } from '@angular/core';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';

// * NOTE :: leave this as require() since this file is built Dynamically from webpack
const {AppServerModuleNgFactory, LAZY_MODULE_MAP} = require('../../dist/server/main.bundle');

const appPort = process.env.PORT || 8888;
const apiPort = process.env.API_PORT || 3000;
const apiPrefix = 'api';
const proxy = createProxyServer();

console.log('Starting the server.');

function root(sub: string): string {
  return path.join(path.resolve(), sub);
}

async function bootstrap(apiServer) {
  // const app = await NestFactory.create(AppModule);

  const app = express();
  // Our Universal express-engine (found @ https://github.com/angular/universal/tree/master/modules/express-engine)

  app.engine(
      'html',
      ngExpressEngine(
        {bootstrap: AppServerModuleNgFactory, providers: [provideModuleMap(LAZY_MODULE_MAP)]}));
    // The angular app is inside the dist/browser folder
    app.set('view engine', 'html');
    app.set('views', root('dist/browser'));

  app.all(`/${apiPrefix}/*`, (req, res) => {
    proxy.web(req, res, {target: `http://localhost:${apiServer.address().port}`});
  });

  app.get('*.*', express.static(root('dist/browser'), {index: false}));

  app.get('/*', (req: express.Request, res: express.Response) => {
    console.time(`GET: ${req.originalUrl}`);
    res.render('index', {req: req, res: res});
    console.timeEnd(`GET: ${req.originalUrl}`);
  });

  const appServer = app.listen(appPort, () => {
    console.log(`Listening on http://localhost:${appServer.address().port}...`);
  });
}

function startNestServer() {
  NestFactory.create(AppModule).then((nestApp) => {
    nestApp.use(bodyParser.json());
    nestApp.setGlobalPrefix(apiPrefix);
    nestApp.listen(apiPort).then((apiServer) => {
      console.log(`Server listening on http://localhost:${apiServer.address().port}...`);
      bootstrap(apiServer);
    })
  })
}

enableProdMode();
startNestServer();
