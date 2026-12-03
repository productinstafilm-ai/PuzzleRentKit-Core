export function quote({daily, days, nextPercent=100, peakPercent=0, peakDays=0, services=0, prePercent=0}) {
  if (![daily,days,nextPercent,peakPercent,peakDays,services,prePercent].every(x=>Number.isFinite(x)&&x>=0)||!Number.isInteger(days)||days<1||!Number.isInteger(peakDays)||peakDays>days||prePercent>100) throw new RangeError('Invalid quote');
  const rent=Math.round(daily*(1+(days-1)*nextPercent/100));
  const extra=Math.round(daily*peakDays*peakPercent/100);
  const total=rent+extra+services, pre=Math.round(total*prePercent/100);
  if (![rent,extra,total,pre].every(Number.isSafeInteger)) throw new RangeError('Use safe integer monetary units');
  return {rent,extra,total,pre,rest:total-pre};
}
