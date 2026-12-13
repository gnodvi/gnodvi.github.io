registerVariant([
  {
    title: "Задание № 1 (Графы)",
    text: "Определите количество различных путей из города А в город Ж, проходящих через город В.",
    answer: "6",
    solution: "<b>Разбор:</b><br>Зачёркиваем дороги мимо В (Б–Д и Г–Е). Путей до В = 3, после В до Ж = 6. <b>Ответ: 6.</b>",
    drawBackground: function(ctx) {
      ctx.save();
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 2;
      ctx.font = "bold 15px Arial";
      const nodes = {
        "А": { x: 60, y: 180 }, "Б": { x: 160, y: 80 }, "В": { x: 160, y: 180 },
        "Г": { x: 160, y: 280 }, "Д": { x: 300, y: 110 }, "Е": { x: 300, y: 250 }, "Ж": { x: 430, y: 180 }
      };
      const edges = [
        ["А","Б"], ["А","В"], ["А","Г"], ["Б","В"], ["Б","Д"],
        ["Г","В"], ["Г","Е"], ["В","Д"], ["В","Е"], ["Д","Ж"], ["Е","Ж"]
      ];
      edges.forEach(([u, v]) => {
        ctx.beginPath(); ctx.moveTo(nodes[u].x, nodes[u].y); ctx.lineTo(nodes[v].x, nodes[v].y); ctx.stroke();
      });
      for (const [name, pt] of Object.entries(nodes)) {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 16, 0, Math.PI * 2);
        ctx.fillStyle = "#e1ecf4"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#003366"; ctx.fillText(name, pt.x - 6, pt.y + 5);
      }
      ctx.restore();
    }
  },
  {
    title: "Задание № 19 (Теория игр)",
    text: "Ходы: +1 или ×2. Победа при ≥ 29 камней. Укажите минимальное S, при котором Ваня выигрывает первым ходом при любой игре Пети.",
    answer: "14",
    solution: "<b>Разбор:</b><br>При S = 14 Петя получает 15 или 28. В обоих случаях Ваня удваивает кучу до 30 или 56. <b>Ответ: 14.</b>",
    drawBackground: null
  }
]);
