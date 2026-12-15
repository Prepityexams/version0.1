const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);
const nativeWindEntry = require.resolve("nativewind");
const expoResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Babel emits these imports from app files, but NativeWind owns the runtime.
  const resolverContext = moduleName.startsWith("react-native-css-interop/")
    ? { ...context, originModulePath: nativeWindEntry }
    : context;

  return (expoResolveRequest ?? context.resolveRequest)(
    resolverContext,
    moduleName,
    platform,
  );
};

module.exports = withNativeWind(config, {
  input: "./global.css",
  configPath: "./tailwind.config.cjs",
});
