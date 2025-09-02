const webpack = require('webpack');
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: 'development',
  entry: "/src/index.js",
  output: {
    publicPath: "auto",
    path: path.resolve(__dirname, "build"),
  },
  devServer: {
    port: 3005,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: {
      index: "/index.html",
    },
    static: path.join(__dirname, "public"),
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        include: path.resolve(__dirname, "src"),
        exclude: path.resolve(__dirname, "node_modules"),
        use: ["babel-loader"],
      },
      {
        test: /\.(scss|css)$/,
        use: ["style-loader", "css-loader", {
          loader: "sass-loader",
          options: {
            implementation: require("sass"),
            sassOptions: {
              quietDeps: true,
            },
          },
        }],        
      },      
      {
        test: /\.(png|jpeg|gif|jpg|svg|ttf)$/i,
        type: "file-loader",
      },
      {
        test: /\.(svg|png|jpg|jpeg|gif|wav)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/[name].[contenthash][ext][query]'
        }
      },
      {
        test: /\.(eot|ttf|woff|woff2|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: "styles/fonts/[name].[contenthash][ext][query]",
        }
      }
    ],
  },
  resolve: {
    alias: { 
      "@": path.resolve(__dirname, "src"),
      constant: path.resolve(__dirname, "src/constant"),
      hooks: path.resolve(__dirname, "src/hooks"),
      pages: path.resolve(__dirname, "src/pages"),      
      services: path.resolve(__dirname, "src/services"),
      store: path.resolve(__dirname, "src/store"),
      styles: path.resolve(__dirname, "src/styles"),
    },
    extensions: ['.js', '.jsx', '.json'], // Resolve JS and JSX files
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "OrionCustomerApp",
      filename: "orionCustomerApp_remote.js",
      exposes: {
        "./Customers": "./src/pages/Customers/Customers",
        "./CustomersDetails": "./src/pages/Customers/CustomersDetails/CustomersDetails",

        /** CUSTOMER REDUCER */
        './CustomerReducer': './src/store/root-reducer',
        
        /** STYLES */
        "./Styles": "./src/styles/index.scss",

      },
      remotes: {
        BaseApp: "BaseApp@http://localhost:3000/baseapp_remote.js",
        CommonModule: "CommonModule@http://localhost:3002/commonModule_remote.js",
      },
      shared: require('./package.json').dependencies,
    }),
    new HtmlWebpackPlugin({
      template: "src/index.html",
    }),
  ],
};
