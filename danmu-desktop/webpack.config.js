const path = require('path');
const fs = require('fs');
const TerserPlugin = require('terser-webpack-plugin');

// Keep a copy of the shared design tokens beside the bundles.
class CopyTokensCssPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('CopyTokensCssPlugin', () => {
      const src = path.resolve(__dirname, '../shared/tokens.css');
      const destDir = path.resolve(__dirname, 'dist');
      const dest = path.join(destDir, 'tokens.css');
      if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
      fs.copyFileSync(src, dest);
    });
  }
}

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
  bundle('./renderer.js', 'electron-renderer', 'renderer.bundle.js', {
    plugins: [new CopyTokensCssPlugin()],
  }),
  // The projection window loads its own entry, without the control-window UI.
  bundle('./overlay-entry.js', 'electron-renderer', 'child.bundle.js'),
  bundle('./preload.js', 'electron-preload', 'preload.bundle.js', {
    output: { libraryTarget: 'commonjs2' },
  }),
];
