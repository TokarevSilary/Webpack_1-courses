const path = require('path');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HTMLWebpackPlugin = require("html-webpack-plugin");



module.exports = {
		mode: 'production',
		entry : './src/index.js',
		plugins: [
			new HTMLWebpackPlugin({
			template: './src/index.html',
		}),

			new MiniCssExtractPlugin({
			filename: 'style.css',
		}),
		],
		module: {
			rules: [
			  {
			    test: /\.css$/i,
			    use: [MiniCssExtractPlugin.loader, "css-loader"],
			  },
			],
	},
};