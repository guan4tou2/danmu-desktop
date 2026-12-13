// A custom group never expands onto an unselected monitor, even on hotplug.
function selected(displays, session) {
  return session?.ids ? displays.filter(d => session.ids.includes(d.id)) : displays;
}

function monitor(session, { screen, getMainWindow, childWindows, createOverlayForDisplay }) {
  const attempts = new Map();
  function check() {
    if (!session.active) return;
    const targets = selected(screen.getAllDisplays(), session);
    const windows = childWindows.filter(w => !w.isDestroyed());
    const connected = targets.filter(d => windows.some(w => w.overlayDisplayId === d.id && w.online));
    if (session.wall?.update(connected)) {
      for (const w of windows) w.webContents.send("overlay:path", session.wall.path);
    }
    const main = getMainWindow();
    if (main && !main.isDestroyed()) {
      main.webContents.send("overlay:health", {
        expected: session.ids || targets.map(d=>d.id),
        connected: connected.map(d=>d.id),
        spanning: !!session.wall?.path,
      });
    }
    return connected.length;
  }

  function watch(win) {
    win.webContents.on("render-process-gone", () => {
      if (!win.isDestroyed()) win.destroy();
    });
    win.on("closed", () => {
      const id = win.overlayDisplayId;
      if (!session.active) return;
      check();
      // External monitor loss is handled by display-watcher. A closed window
      // on a still-connected monitor needs repair even without a metrics event.
      if (!screen.getAllDisplays().some(d => d.id === id)) return;
      const recent = (attempts.get(id) || []).filter(time => Date.now() - time < 60000);
      if (recent.length >= 3) return;
      attempts.set(id, [...recent, Date.now()]);
      setTimeout(() => {
        if (!session.active || !getMainWindow() || getMainWindow().isDestroyed()) return;
        if (childWindows.some(w => !w.isDestroyed() && w.overlayDisplayId === id)) return;
        const display = selected(screen.getAllDisplays(),session).find(d=>d.id===id);
        if (display) createOverlayForDisplay(display,session);
      }, 1200);
    });
  }
  return {check, watch};
}

module.exports = { selected, monitor };
