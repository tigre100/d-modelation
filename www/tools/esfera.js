// Ferramenta: Esfera (só de quadrados) — D-Modelation 1
DM.addTool({
  id: "esfera", nome: "＋ Esfera", versao: "1.0.0", onde: "add",
  dica: "Adiciona uma esfera feita só de quadrados",
  executar(dm) {
    const { r3, orient } = dm.util, T = dm.THREE, n = 4, v = [], key = {}, f = [];
    const id = p => {
      const l = Math.hypot(p[0], p[1], p[2]);
      const q = [r3(p[0] / l * .5), r3(p[1] / l * .5 + .5), r3(p[2] / l * .5)], k = q.join(",");
      if (key[k] === undefined) { key[k] = v.length; v.push(q); }
      return key[k];
    };
    for (const a of [0, 1, 2]) for (const s of [-1, 1]) {
      const u = (a + 1) % 3, w = (a + 2) % 3;
      const P = (i, j) => { const p = [0, 0, 0]; p[a] = s; p[u] = -1 + 2 * i / n; p[w] = -1 + 2 * j / n; return id(p); };
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) f.push({ i: [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)] });
    }
    const malha = orient({ v, f }, c => c.clone().sub(new T.Vector3(0, .5, 0)));
    dm.addPeca(dm.novaPeca("Esfera", malha));
    dm.say("Esfera adicionada (96 quadrados).");
  }
});
