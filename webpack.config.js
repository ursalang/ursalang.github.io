const path = require('path')
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin')
const WatchExternalFilesPlugin = require('webpack-watch-files-plugin').default

module.exports = {
    entry: {
        readme: './js/readme.js',
        tutorial: './js/tutorial.js',
    },
    mode: 'development',
    output: {
        path: path.resolve(__dirname, 'pages'),
        filename: '[name].bundle.js',
    },
    plugins: [
        // Browsers have a native console; the console-browserify polyfill
        // creates an import cycle (util -> console -> assert -> util) that
        // can leave util.inspect undefined when assert is loaded.
        new NodePolyfillPlugin({ excludeAliases: ['console'] }),
        new WatchExternalFilesPlugin({ files: ['./pages/**/*'] }),
    ],
    resolve: {
        alias: {
            child_process: false,
            fs: false
        }
    }
}