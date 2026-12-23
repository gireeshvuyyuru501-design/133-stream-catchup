// Stream Catchup — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  s.n=Math.max(0,(s.n||0)+(a-b)*c);
  return [a-b,b>a?s.n/(b-a):null,s.n]
}
if(typeof module!=='undefined')module.exports=score
