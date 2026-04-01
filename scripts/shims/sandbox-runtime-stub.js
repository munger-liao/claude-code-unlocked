// Stub for @anthropic-ai/sandbox-runtime
// Provides minimal implementation to allow CLI to start

const noopAsync = async () => {};
const noopSync = () => {};
const returnUndefined = () => undefined;
const returnEmptyArray = () => [];
const returnEmptyObject = () => ({});
const returnFalse = () => false;
const returnTrue = () => true;

export const SandboxManager = {
  initialize: noopAsync,
  isSupportedPlatform: returnFalse,
  checkDependencies: () => ({ errors: ['sandbox-runtime not available'], warnings: [] }),
  getFsReadConfig: returnEmptyObject,
  getFsWriteConfig: returnEmptyObject,
  getNetworkRestrictionConfig: returnEmptyObject,
  getIgnoreViolations: returnUndefined,
  getAllowUnixSockets: returnUndefined,
  getAllowLocalBinding: returnUndefined,
  getEnableWeakerNestedSandbox: returnUndefined,
  getProxyPort: returnUndefined,
  getSocksProxyPort: returnUndefined,
  getLinuxHttpSocketPath: returnUndefined,
  getLinuxSocksSocketPath: returnUndefined,
  waitForNetworkInitialization: async () => false,
  wrapWithSandbox: async (cmd) => cmd,
  getSandboxViolationStore: () => ({
    getViolations: returnEmptyArray,
    clearViolations: noopSync,
    addViolation: noopSync,
  }),
  annotateStderrWithSandboxFailures: (cmd, stderr) => stderr,
  cleanupAfterCommand: noopSync,
  updateConfig: noopSync,
  reset: noopAsync,
};

export const SandboxViolationStore = class {
  getViolations() { return []; }
  clearViolations() {}
  addViolation() {}
};

export const SandboxRuntimeConfigSchema = {
  parse: (x) => x,
  safeParse: (x) => ({ success: true, data: x }),
};

export default SandboxManager;
