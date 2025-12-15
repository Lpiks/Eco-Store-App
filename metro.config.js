// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// This config is only needed if you need to specifically modify asset resolvers or source extensions
// For a basic Expo project, the default configuration is usually enough.

module.exports = withNativeWind(config, { input: "./global.css" });