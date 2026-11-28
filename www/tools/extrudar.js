// Ferramenta: Extrudar — D-Modelation 1
DM.addTool({
  id: "extrudar", nome: "⇪ Extrudar", versao: "1.0.0", onde: "edit", tecla: "e",
  dica: "Puxa as faces selecionadas para fora, criando volume",
  executar(dm) {
    const o = dm.peca();
    if (!o) return dm.say("Selecione uma peça primeiro.");
    const faces = dm.selFaces();
    if (!faces.length) {
      if (dm.selecaoModo !== "f") dm.trocarSelecao("f");
      return dm.say("Extrudar: toque nas faces (modo ▢ Face) e aperte de novo.");
    }
    const { V, P3, ekey, newell, compact, copyFace } = dm.util;
    const cnt = {};
    faces.forEach(fi => { const ix = o.f[fi].i; ix.forEach((a, k) => { const key = ekey(a, ix[(k + 1) % ix.length]); cnt[key] = (cnt[key] || 0) + 1; }); });
    const nrm = new dm.THREE.Vector3();
    faces.forEach(fi => nrm.add(newell(o.v, o.f[fi].i)));
    if (nrm.length() < 1e-3) nrm.copy(newell(o.v, o.f[faces[0]].i));
    nrm.normalize();
    const map = {};
    faces.forEach(fi => o.f[fi].i.forEach(i => {
      if (map[i] === undefined) { map[i] = o.v.length; o.v.push(P3(V(o.v[i]).addScaledVector(nrm, .25))); }
    }));
    faces.forEach(fi => {
      const f = o.f[fi], ix = f.i;
      ix.forEach((a, k) => { const b = ix[(k + 1) % ix.length]; if (cnt[ekey(a, b)] === 1) o.f.push(copyFace(f, [a, b, map[b], map[a]])); });
      f.i = ix.map(i => map[i]);
    });
    compact(o);
    dm.trocarSeta("translate");
    dm.selecionar(dm.selecaoModo === "f" ? { f: faces } : { v: [...new Set(faces.flatMap(fi => o.f[fi].i))] });
    dm.commit();
    dm.say("Extrudado! Arraste a seta para puxar mais.");
  }
});
