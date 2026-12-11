// Keep each page's real MutationObservers active until its jsdom test ends.
module.exports = function cleanupObservers() {
  const NativeObserver = window.MutationObserver;
  const observers = new Set();
  beforeEach(() => {
    window.MutationObserver = class extends NativeObserver {
      constructor(callback) {
        super(callback);
        observers.add(this);
      }
    };
  });
  afterEach(() => {
    for (const observer of observers) observer.disconnect();
    observers.clear();
    window.MutationObserver = NativeObserver;
  });
};
