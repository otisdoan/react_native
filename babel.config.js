module.exports = function (api) {
  api.cache(true);
  return {
    presets: [["babel-preset-expo", { jsxImportSource: "nativewind" }]],
    plugins: [
      "nativewind/babel",
      // Đảm bảo expo-router plugin được load sau
      require.resolve("expo-router/babel"),
    ],
  };
};
