// Polyfill for Node.js < 22.3.0
if (typeof process !== 'undefined' && !process.getBuiltinModule) {
  // @ts-ignore
  process.getBuiltinModule = (moduleName: string) => {
    return require(moduleName)
  }
}
