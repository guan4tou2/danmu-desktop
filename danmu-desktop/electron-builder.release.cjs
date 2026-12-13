// Local builds retain the ad-hoc identity in package.json. Release builds
// must use the distribution certificate imported by electron-builder.
const { build } = require("./package.json");
const { identity, ...mac } = build.mac;
module.exports = {
  ...build,
  forceCodeSigning: true,
  mac: { ...mac, hardenedRuntime: true, notarize: true },
};
