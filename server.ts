import 'zone.js/dist/zone-node';
import 'reflect-metadata';
import {enableProdMode} from '@angular/core';
// Express Engine
import {ngExpressEngine} from '@nguniversal/express-engine';
// Import module map for lazy loading
import {provideModuleMap} from '@nguniversal/module-map-ngfactory-loader';
import * as bodyParser from 'body-parser';

import * as express from 'express';
import {join} from 'path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/server/app.module';
import { createProxyServer } from 'http-proxy';

// Faster server renders w/ Prod mode (dev mode never needed)
enableProdMode();

const PORT = process.env.PORT || 4000;
const API_PORT = process.env.API_PORT || 3000;
const DIST_FOLDER = join(process.cwd(), 'dist');
const apiPrefix = 'api';

// * NOTE :: leave this as require() since this file is built Dynamically from webpack
const {AppServerModuleNgFactory, LAZY_MODULE_MAP} = require('./dist/server');

function startUniversalServer(apiServer: any): void {

  // Express server
  const app = express();

  app.get('*', function (req, res, next) {
    // http://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/TerminologyandKeyConcepts.html#x-forwarded-proto
    if (req.get('x-forwarded-proto') && req.get('x-forwarded-proto') !== 'https') {
      res.set('x-forwarded-proto', 'https');
      if (req.get('host').split('.')[0] !== 'www') {
        res.redirect('https://www.' + req.get('host') + req.url);
      } else {
        res.redirect('https://' + req.get('host') + req.url);
      }
    } else {
      next();
    }
  });

  // Our Universal express-engine (found @ https://github.com/angular/universal/tree/master/modules/express-engine)
  app.engine('html', ngExpressEngine({
    bootstrap: AppServerModuleNgFactory,
    providers: [
      provideModuleMap(LAZY_MODULE_MAP)
    ]
  }));

  const proxy = createProxyServer();

  app.all(`/${apiPrefix}/*`, (req, res) => {
    proxy.web(req, res, {target: `http://localhost:${apiServer.address().port}`});
  });

  app.set('view engine', 'html');
  app.set('views', join(DIST_FOLDER, 'browser'));

// Example Express Rest API endpoints
// app.get('/api/**', (req, res) => { });

// Server static files from /browser
  app.get('*.*', express.static(join(DIST_FOLDER, 'browser'), {
    maxAge: '1y'
  }));

// All regular routes use the Universal engine
  app.get('*', (req, res) => {
    res.render('index', { req });
  });

// Start up the Node server
  app.listen(PORT, () => {
    console.log(`Node Express server listening on http://localhost:${PORT}`);
  });
}

function startServers(): void {
  NestFactory.create(AppModule).then((nestApp) => {

    nestApp.use(bodyParser.json({limit: '50mb'}));
    nestApp.use(bodyParser.urlencoded({limit: '50mb', extended: true}));
    nestApp.setGlobalPrefix('api');
    nestApp.listen(API_PORT).then((apiServer) => {
      console.log(`Listening on http://localhost:${apiServer.address().port}...`);
      startUniversalServer(apiServer);
    });
  });
}

startServers();


