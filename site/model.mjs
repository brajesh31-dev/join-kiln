const id=x=>typeof x==='string'&&/^[a-z0-9-]+$/.test(x);
export function validate(s){if(!s||!id(s.id)||typeof s.title!=='string'||typeof s.leftTitle!=='string'||typeof s.rightTitle!=='string')throw Error('Invalid scenario');for(const side of ['left','right']){const rows=s[side];if(!Array.isArray(rows)||rows.length>16||new Set(rows.map(r=>r.id)).size!==rows.length||!rows.every(r=>id(r.id)&&typeof r.label==='string'&&r.label.length<=100&&(r.key===null||typeof r.key==='string'&&r.key.length<=40)))throw Error('Invalid row')}return s}
export function keyOf(value,policy){if(!['exact','fold'].includes(policy)||!(value===null||typeof value==='string'))throw Error('Invalid key policy');if(value===null||value.trim()==='')return null;return policy==='fold'?value.trim().toLowerCase():value}
export function initial(s){validate(s);return {excluded:{left:[],right:[]},previous:null}}
export function toggle(s,state,side,rowId){if(!['left','right'].includes(side)||!s[side].some(r=>r.id===rowId))throw Error('Unknown row');const rows=state.excluded[side];return {excluded:{...state.excluded,[side]:rows.includes(rowId)?rows.filter(x=>x!==rowId):[...rows,rowId]},previous:state.excluded}}
export function undo(state){return state.previous===null?state:{excluded:state.previous,previous:null}}
export function join(s,state,mode='inner',policy='exact'){validate(s);if(!['inner','left','right','full'].includes(mode)||!['exact','fold'].includes(policy))throw Error('Invalid join options');
 for(const side of ['left','right'])if(!Array.isArray(state.excluded[side])||new Set(state.excluded[side]).size!==state.excluded[side].length||state.excluded[side].some(id=>!s[side].some(r=>r.id===id)))throw Error('Invalid exclusions');
 const left=s.left.filter(r=>!state.excluded.left.includes(r.id)),right=s.right.filter(r=>!state.excluded.right.includes(r.id)),groups=new Map(),rightIndex=new Map();
 function group(k){if(!groups.has(k))groups.set(k,{key:k,left:[],right:[]});return groups.get(k)}
 for(const r of left){const k=keyOf(r.key,policy);group(k).left.push(r.id)}
 for(const r of right){const k=keyOf(r.key,policy);group(k).right.push(r.id);if(k!==null){if(!rightIndex.has(k))rightIndex.set(k,[]);rightIndex.get(k).push(r)}}
 const rows=[],matchedRight=new Set();let pairCount=0,leftOnly=0,rightOnly=0;
 for(const l of left){const k=keyOf(l.key,policy),rs=k===null?[]:(rightIndex.get(k)||[]);if(rs.length){for(const r of rs){rows.push({left:l,right:r,key:k,type:'pair'});matchedRight.add(r.id);pairCount++}}else{leftOnly++;if(mode==='left'||mode==='full')rows.push({left:l,right:null,key:k,type:'left-only'})}}
 for(const r of right)if(!matchedRight.has(r.id)){rightOnly++;if(mode==='right'||mode==='full')rows.push({left:null,right:r,key:keyOf(r.key,policy),type:'right-only'})}
 const ledger=[...groups.values()].map(g=>({...g,pairs:g.key===null?0:g.left.length*g.right.length,shape:g.key===null?'missing':!g.left.length||!g.right.length?'one side only':g.left.length>1&&g.right.length>1?'many-to-many':g.left.length>1?'many-to-one':g.right.length>1?'one-to-many':'one-to-one'}));
 return {rows,ledger,pairCount,leftOnly,rightOnly,inputLeft:left.length,inputRight:right.length,outputCount:rows.length};
}
export function filterRows(result,kind='all',key=undefined){if(!['all','pair','left-only','right-only'].includes(kind))throw Error('Invalid filter');return result.rows.filter(r=>(kind==='all'||r.type===kind)&&(key===undefined||r.key===key))}
