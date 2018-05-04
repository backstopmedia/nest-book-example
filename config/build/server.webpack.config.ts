import 'ts-helpers';

// import {AngularCompilerPlugin} from '@ngtools/webpack';
import * as path from 'path';
import * as webpack from 'webpack';

const copyWebpackPlugin: any = require('copy-webpack-plugin');
const nodeExternals = require('webpack-node-externals');

function root(sub: string): string {
  return path.join(path.resolve(), sub);
}

// ============================================================================

const webpackConfig: webpack.Configuration = {
  entry: { app: root('src/server/main.server.ts') },
  target: 'node',
  resolve: {
    extensions: ['.ts', '.js'],
  },
  externals: [nodeExternals({whitelist:[/^@ng-bootstrap\/ng-bootstrap/]})],
  output: { path: root('dist/server'), pathinfo: true, filename: 'server.js' },
  stats: { warnings: false }, // suppress Angular warning
  module: {
    rules: [{ test: /\.ts$/, loader: 'ts-loader' }]
    // rules: [
    //   {
    //     test: /(?:\.ngfactory\.js|\.ngstyle\.js|\.ts)$/,
    //     loader: '@ngtools/webpack'
    //   },
    //   { test: /\.html$/, use: ['raw-loader'] },
    //   {
    //     test: /\.(png|jpe?g|gif|svg|woff|woff2|ttf|eot|ico)$/,
    //     loader: 'file?name=assets/[name].[hash].[ext]'
    //   },
    //   { test: /\.css$/, use: ['to-string-loader', 'css-loader'] },
    //   { test: /\.scss$/, use: ['raw-loader', 'sass-loader'] },
    //   { test: /\.node$/, use: 'node-loader' }
    // ],
    // noParse: [/dtrace-provider.js$/],
  },
  plugins: [
    // new AngularCompilerPlugin({
    //   tsConfigPath: root('webpack.server.tsconfig.json'),
    //   entryModule: root('src/browser/app/app.server.module#AppServerModule'),
    //   sourceMap: false
    // }),
    new webpack.ContextReplacementPlugin(/(.+)?angular(\\|\/)core(.+)?/, root('src')),
    new webpack.ContextReplacementPlugin(/(.+)?nestjs(\\|\/)core(.+)?/, root('src')),
    new webpack.ContextReplacementPlugin(/socket\.io(.+)?/, root('src')),
    new webpack.ContextReplacementPlugin(/bindings(.+)?/, root('src')),
    new webpack.ContextReplacementPlugin(/express(.+)?/, root('src')),
    new webpack.ContextReplacementPlugin(/hiredis(.+)?/, root('src')),
    new copyWebpackPlugin(
      [],
      {
        debug: 'warning', // set to 'info' to for copy debug output
        ignore: [], // set any files to ignore here
      }),
  ],
  devServer: {
    historyApiFallback: true,
  }
};

// ============================================================================

function main(): void {
  console.log(`Server build...`);
}

main();

module.exports = (env: any): void => {
  console.log(env);
};

module.exports = webpackConfig;
