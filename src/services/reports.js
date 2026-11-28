function summarize(expenses) {
  const byCategory=new Map(),byDay=new Map(),byMonth=new Map();
  let total=0;
  for(const e of expenses){
    if(!Number.isSafeInteger(e.amount)||e.amount<0) throw new Error('Invalid stored expense amount');
    total+=e.amount;
    byCategory.set(e.category,(byCategory.get(e.category)||0)+e.amount);
    byDay.set(e.date,(byDay.get(e.date)||0)+e.amount);
    const month=e.date.slice(0,7);
    byMonth.set(month,(byMonth.get(month)||0)+e.amount);
  }
  const category=[...byCategory].map(([name,amount])=>({name,amount,percentage:total?Math.round(amount/total*10000)/100:0})).sort((a,b)=>b.amount-a.amount||a.name.localeCompare(b.name));
  const daily=[...byDay].map(([date,amount])=>({date,amount})).sort((a,b)=>a.date.localeCompare(b.date));
  const monthly=[...byMonth].map(([month,amount])=>({month,amount})).sort((a,b)=>a.month.localeCompare(b.month));
  return {total,transactionCount:expenses.length,category,daily,monthly};
}
module.exports={summarize};
