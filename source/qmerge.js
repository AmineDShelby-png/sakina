// ======== FUSION : niveaux des questions existantes + ajouts ========
const DIFF = {
 sira:"112112111213222221231212222331", califes:"1311232122232212322211222", meres:"21222211113333333232",
 compagnons:"1212112322321322221223321", coran:"1112311121232322121111121", prophetes:"11211121122312132121",
 hadith:"11121211122223212222323", fiqh:"12312211211223233323332222222233332", maliki:"132212232223221232",
 hist:"1112122121122322131122132", pers:"1223333123112221211211121", cg:"211211121122111211132321212111",
 anim:"1112222212123112231212323"
};
QUIZ.forEach(c => {
  const s = DIFF[c.id] || "";
  c.q.forEach((q, i) => { if(!q.d) q.d = +(s[i] || 2); });
  if(QX[c.id]) c.q.push(...QX[c.id]);
});
QUIZ.find(c => c.id === "meres").name = "Mères des croyants et grandes femmes";