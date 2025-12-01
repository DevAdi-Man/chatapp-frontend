const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");

const defaultConfig = getDefaultConfig(__dirname);
const config = {
	resolver: {
		sourceExts: ["jsx", "js", "ts", "tsx", "cjs", "json"],
	},
};
module.exports = mergeConfig(defaultConfig, config);
