const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: { publicPath: "auto" },
  devServer: {
    port: 3000,
    static: path.join(__dirname, "public"),
    historyApiFallback: true
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            sourceType: "unambiguous",
            presets: [
              ["@babel/preset-env", { targets: "defaults" }],
              ["@babel/preset-react", { runtime: "automatic" }]
            ]
          }
        }
      }
    ]
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "shell",
      remotes: {
        mf_home: "mf_home@http://localhost:3001/remoteEntry.js",
        mf_auth: "mf_auth@http://localhost:3002/remoteEntry.js",
        mf_perfil: "mf_perfil@http://localhost:3003/remoteEntry.js",
        mf_dashboard: "mf_dashboard@http://localhost:3004/remoteEntry.js"
      },
shared: {
  react: { singleton: true, eager: true, requiredVersion: false },
  "react-dom": { singleton: true, eager: true, requiredVersion: false }
}
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" })
  ],
  resolve: { extensions: [".js", ".jsx"] }
};
