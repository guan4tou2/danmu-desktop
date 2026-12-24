// Saved groups contain display IDs (never transient enumeration indexes).
const {loadSettings} = require("./settings");
const storageKey = "danmu-display-groups";
function groups() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(parsed?.items)) {
      parsed.items = parsed.items.filter(item => typeof item?.name === "string" &&
        Array.isArray(item.ids) && item.ids.length && item.ids.every(Number.isInteger));
      return parsed;
    }
  } catch (_) {}
  return {active:"",items:[]};
}
function activeGroup() {
  const saved = groups();
  return saved.items.find(item => item.name === saved.active) || null;
}

function initGroups(api, refresh) {
  const dialog = document.getElementById("screen-groups");
  if (!dialog) return;
  const $ = s => dialog.querySelector(s);
  const t = key => i18n.t("stage"+key);
  const sync = document.getElementById("sync-multi-display-checkbox");
  const picker = $("#group-picker");
  const name = $("#group-name");
  const map = $("#group-map");
  const rows = $("#group-rows");
  const open = document.getElementById("manage-screens");
  let displays = [];
  const displayNames = new Map();
  function paint(profile) {
    name.value = profile?.name || "";
    name.setAttribute("aria-label", t("Name"));
    $("#group-delete").hidden = !profile;
    map.replaceChildren();
    rows.replaceChildren();
    const boxes = displays.map(d=>d.bounds);
    const left = Math.min(...boxes.map(b=>b.x)), top = Math.min(...boxes.map(b=>b.y));
    const width = Math.max(...boxes.map(b=>b.x+b.width))-left;
    const height = Math.max(...boxes.map(b=>b.y+b.height))-top;
    const scale = Math.min((map.clientWidth-6)/width, 136/height);
    displays.forEach(({id,bounds:b,label},i) => {
      const tag = document.createElement("button");
      tag.type = "button";
      tag.textContent = String(i+1);
      tag.setAttribute("aria-label", (i+1)+" "+label);
      Object.assign(tag.style, {
        left: ((map.clientWidth-width*scale)/2+(b.x-left)*scale)+"px",
        top: ((144-height*scale)/2+(b.y-top)*scale)+"px",
        width:b.width*scale+"px",height:b.height*scale+"px",
      });
      map.append(tag);
      const row = document.createElement("fieldset");
      row.dataset.id = id;
      const legend = document.createElement("legend");
      const title = document.createElement("label");
      const chosen = document.createElement("input");
      chosen.type = "checkbox";
      chosen.checked = !profile?.ids || profile.ids.includes(id);
      title.append(chosen, (i+1)+". "+label+" ("+b.width+"×"+b.height+")");
      legend.append(title);
      row.append(legend);
      function update() {
        tag.setAttribute("aria-pressed",String(chosen.checked));
        row.disabled = !chosen.checked;
        $("#group-save").disabled = !rows.querySelector("legend input:checked");
      }
      tag.onclick = () => chosen.click();
      chosen.onchange = update;
      for (const [key, keyName, min, max, step, initial] of [
        ["scale","Scale",50,200,5,100],["opacity","Opacity",10,100,5,100],["safe","Safe",0,20,1,null],
      ]) {
        const field = document.createElement("label");
        const input = document.createElement("input");
        Object.assign(input,{type:"number", min, max, step, value:profile?.tuning?.[id]?.[key] ?? initial ?? "",
          placeholder:t("Auto"),required:initial!=null,name:key});
        field.append(t(keyName),input);
        row.append(field);
      }
      rows.append(row);
      update();
    });
  }
  function render() {
    const saved = groups();
    picker.replaceChildren(new Option(t("All"),""));
    for (const item of saved.items) picker.add(new Option(item.name,item.name));
    picker.value = saved.active;
    paint(activeGroup());
  }
  open.onclick = () => { dialog.showModal(); render(); $("#group-scroll").scrollTop=0; };
  $("#group-close").onclick = () => dialog.close();
  $("#group-identify").onclick = () => api.identifyDisplays();
  picker.onchange = () => paint(groups().items.find(item=>item.name===picker.value));
  function save(saved) {
    localStorage.setItem(storageKey,JSON.stringify(saved));
    localStorage.setItem("danmu-settings",JSON.stringify({...loadSettings(),syncMultiDisplay:true}));
    dialog.close();
    sync.checked = true;
    sync.dispatchEvent(new Event("change",{bubbles:true}));
    refresh(displays);
  }
  $("#group-delete").onclick = () => {
    const saved = groups();
    saved.items = saved.items.filter(item=>item.name!==picker.value);
    if (saved.active===picker.value) saved.active="";
    localStorage.setItem(storageKey,JSON.stringify(saved));
    render();refresh(displays);
  };
  $("form").onsubmit = event => {
    event.preventDefault();
    const saved = groups();
    // A temporarily disconnected member stays in its existing named group.
    const previous = saved.items.find(item=>item.name===picker.value && item.name===name.value.trim());
    const ids = previous?.ids.filter(id=>!displays.some(d=>d.id===id)) || [];
    const tuning = Object.fromEntries(ids.map(id=>[id,previous.tuning?.[id]]));
    for (const row of rows.children) {
      if (!row.querySelector("legend input").checked) continue;
      const id = Number(row.dataset.id);
      ids.push(id);
      tuning[id] = Object.fromEntries([...row.querySelectorAll("input[type=number]")].map(el=>
        [el.name, el.value === "" ? null : Number(el.value)]));
    }
    if (!ids.some(id=>displays.some(d=>d.id===id))) return;
    saved.active = name.value.trim() || (ids.length===displays.length ? "" : t("Custom"));
    if (!saved.active && Object.values(tuning).some(v=>v.scale!==100 || v.opacity!==100 || v.safe!=null)) saved.active=t("Custom");
    if (saved.active) {
      const group = {ids,tuning,name:saved.active};
      saved.items = saved.items.filter(item=>item.name!==saved.active);
      saved.items.push(group);
    }
    save(saved);
  };
  api.onDisplayHealth?.(({expected,connected})=>{
    const banner = document.getElementById("screen-health");
    const missing = expected.filter(id=>!connected.includes(id));
    banner.hidden = !missing.length || !sync.disabled;
    banner.textContent = t("Missing")+" "+missing.map(id=>displayNames.get(id) || id).join(", ") +
      " ("+connected.length+"/"+expected.length+")";
    for (const chip of document.querySelectorAll("[data-client-screens] button")) {
      chip.classList.toggle("is-missing",missing.includes(Number(chip.dataset.id)));
    }
  });
  return list => {
    displays = list;
    for (const d of displays) displayNames.set(d.id,d.label);
    const group = activeGroup();
    const label = sync.closest("label")?.querySelector(".client-group-label");
    if (label) {
      label.dataset.i18n = group ? "stageUseGroup" : "syncMultiDisplay";
      label.textContent = i18n.t(label.dataset.i18n);
    }
    open.textContent = group ? group.name : t("Manage");
    if (dialog.open) render();
    return group;
  };
}
module.exports = { activeGroup, initGroups };
