const path = require('path');

module.exports = {
  entry: './main.cjs',
  mode: 'production',
  target: 'web',
  output: {
    filename: 'main.webpack.js'
  },
};
