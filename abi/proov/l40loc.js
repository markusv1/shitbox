// node l40loc.js X Z aRad "pts..." -> local
const [X,Z,a,p]=process.argv.slice(2);const c=Math.cos(+a),s=Math.sin(+a);console.log(p.trim().split(/\s+/).map(q=>{const [x,z]=q.split(',').map(Number),dx=x-X,dz=z-Z;return `[${(dx*c-dz*s).toFixed(1)}, ${(dx*s+dz*c).toFixed(1)}]`}).join(', '));
