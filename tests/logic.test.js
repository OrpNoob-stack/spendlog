const test=require('node:test');
const assert=require('node:assert/strict');
const {validateExpense,isCalendarDate,parseRange,buildDateQuery}=require('../src/utils/validators');
const {summarize}=require('../src/services/reports');
const expense={date:'2026-11-01',description:' Lunch ',category:'food',amount:1250};
test('valid and leap-day calendar dates',()=>{
 assert.equal(isCalendarDate('2024-02-29'),true);
 assert.equal(isCalendarDate('2026-02-29'),false);
 assert.equal(isCalendarDate('2026-11-31'),false);
 assert.equal(isCalendarDate('2026-11-01'),true);
});
test('expense validation preserves centavos and trims description',()=>{
 const result=validateExpense(expense);
 assert.deepEqual(result.value,{...expense,description:'Lunch'});
 assert.equal(validateExpense({...expense,amount:12.5}).error!==undefined,true);
 assert.equal(validateExpense({...expense,category:'unknown'}).error!==undefined,true);
 assert.equal(validateExpense({...expense,admin:true}).error!==undefined,true);
 assert.equal(validateExpense({...expense,description:'  '}).error!==undefined,true);
});
test('partial updates validate allowed fields',()=>{
 assert.deepEqual(validateExpense({description:'Updated'},true).value,{description:'Updated'});
 assert.ok(validateExpense({},true).error);
});
test('date bounds both included',()=>{
 assert.equal(parseRange({startDate:'2026-11-01',endDate:'2026-11-05'}).error,undefined);
 assert.ok(parseRange({startDate:'2026-11-06',endDate:'2026-11-05'}).error);
});
test('three report totals reconcile and group correctly',()=>{
 const list=[
 {date:'2026-11-01',category:'food',amount:10000},
 {date:'2026-11-01',category:'transport',amount:5000},
 {date:'2026-11-02',category:'food',amount:7500},
 {date:'2026-11-05',category:'education',amount:12500}
 ];
 const r=summarize(list);
 assert.equal(r.total,35000);
 assert.equal(r.category.reduce((n,x)=>n+x.amount,0),35000);
 assert.equal(r.daily.reduce((n,x)=>n+x.amount,0),35000);
 assert.equal(r.monthly.reduce((n,x)=>n+x.amount,0),35000);
 assert.equal(r.daily[0].amount,15000);
 assert.equal(r.monthly[0].month,'2026-11');
 assert.equal(r.transactionCount,4);
});
test('empty reports return empty datasets',()=>{
 const s=summarize([]);assert.equal(s.total,0);assert.deepEqual(s.category,[]);assert.deepEqual(s.daily,[]);assert.deepEqual(s.monthly,[]);
});

test('database date filter uses inclusive >= and <= operators',()=>{
 assert.deepEqual(buildDateQuery('2026-11-01','2026-11-05'),{date:{$gte:'2026-11-01',$lte:'2026-11-05'}});
 assert.deepEqual(buildDateQuery(null,null),{});
 assert.deepEqual(buildDateQuery('2026-11-01',null),{date:{$gte:'2026-11-01'}});
 assert.deepEqual(buildDateQuery(null,'2026-11-05'),{date:{$lte:'2026-11-05'}});
});
test('daily and monthly reports separate dates across month boundary',()=>{
 const r=summarize([{date:'2026-11-30',category:'food',amount:1001},{date:'2026-12-01',category:'food',amount:203},{date:'2026-12-01',category:'transport',amount:499}]);
 assert.equal(r.total,1703);
 assert.deepEqual(r.daily.map(x=>[x.date,x.amount]),[['2026-11-30',1001],['2026-12-01',702]]);
 assert.deepEqual(r.monthly.map(x=>[x.month,x.amount]),[['2026-11',1001],['2026-12',702]]);
});
test('rejected invalid boundary dates, empty categories, nonnumeric money',()=>{
 assert.ok(parseRange({startDate:'2026-02-30',endDate:'2026-03-01'}).error);
 assert.ok(validateExpense({date:'2026-11-27',description:'Item',category:'food',amount:'123'}).error);
 assert.ok(validateExpense({date:'2026-11-27',description:'Item',category:'food',amount:0}).error);
 assert.ok(validateExpense({date:'2026-11-27',description:'Item',category:'food',amount:1.1}).error);
});
