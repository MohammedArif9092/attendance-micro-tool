function safeNumber(v){ v = Number(v); return isNaN(v)||v<0 ? 0 : v; }

function calculate(){
  const total = safeNumber(document.getElementById('total').value);
  const attended = safeNumber(document.getElementById('attended').value);
  let target = safeNumber(document.getElementById('target').value);
  if(target>100) target=100;
  if(attended>total){
    showOutput('Attended classes cannot exceed total classes.', true);
    return;
  }

  const currentPct = total === 0 ? 0 : (attended/total)*100;
  const roundedPct = Math.round(currentPct*100)/100;

  // If already at or above target
  if(roundedPct >= target){
    // Calculate how many classes can be missed while staying >= target
    // Let x = additional total classes, a = attended (no more attendance), we need (attended)/(total + x) >= target/100
    // Solve for x negative? Better compute maximum misses allowed if attending all future classes is not desired.
    showOutput(
      `Current attendance: ${roundedPct}% — You have already reached your target of ${target}%.` +
      `\nYou can miss up to ${maxMissable(total, attended, target)} more class(es) and stay at or above target.`
    );
    return;
  }

  // Classes needed if you attend all future classes
  // Need minimal n such that (attended + n)/(total + n) >= target/100
  const needed = classesNeeded(total, attended, target);

  showOutput(`Current attendance: ${roundedPct}%.
To reach ${target}% (if you attend every upcoming class), you need to attend at least ${needed} more class(es).`);
}

function classesNeeded(total, attended, targetPct){
  const T = targetPct/100;
  // Solve for n: (attended + n) / (total + n) >= T
  // (attended + n) >= T*(total + n) => attended + n >= T*total + T*n
  // n - T*n >= T*total - attended => n*(1-T) >= T*total - attended
  const numerator = T*total - attended;
  const denom = 1 - T;
  if(denom <= 0) return 0;
  const n = Math.ceil(Math.max(0, numerator/denom));
  return n;
}

function maxMissable(total, attended, targetPct){
  const T = targetPct/100;
  // We want largest m such that (attended) / (total + m) >= T  where m is additional classes missed (i.e., total increases but attended doesn't)
  // attended >= T*(total + m) => m <= (attended/T) - total
  if(T === 0) return Infinity;
  const maxm = Math.floor((attended / T) - total);
  return Math.max(0, maxm);
}

function showOutput(text, isError){
  const el = document.getElementById('output');
  el.style.borderColor = isError ? '#ffd7d7' : '#e6eefc';
  el.textContent = text;
}

document.getElementById('calculate').addEventListener('click', calculate);
document.getElementById('reset').addEventListener('click', ()=>{
  document.getElementById('total').value = 100;
  document.getElementById('attended').value = 72;
  document.getElementById('target').value = 75;
  document.getElementById('output').textContent = '';
});
