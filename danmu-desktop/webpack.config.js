const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

function bundle(entry, target, filename, { output = {}, ...options } = {}) {
  return {
    mode: 'production',
    entry,
    target,
    output: { path: path.resolve(__dirname, 'dist'), filename, ...output },
    optimization: {
      minimize: true,
      minimizer: [new TerserPlugin()],
    },
    module: {
      rules: [{
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: { presets: ['@babel/preset-env'] },
        },
      }],
    },
    ...options,
  };
}

module.exports = [
  bundle('./main.js', 'electron-main', 'main.bundle.js', {
    node: { __dirname: false, __filename: false },
  }),
  bundle('./renderer.js', 'electron-renderer', 'renderer.bundle.js'),
  // The projection window loads its own entry, without the control-window UI.
  bundle('./overlay-entry.js', 'electron-renderer', 'child.bundle.js'),
  bundle('./preload.js', 'electron-preload', 'preload.bundle.js', {
    output: { libraryTarget: 'commonjs2' },
  }),
];
