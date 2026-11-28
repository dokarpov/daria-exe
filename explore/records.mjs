import {compare} from './evidence.mjs';
export const recordIds=['source','day1','day7','limitations'];
export const unknown=['revenue','player motives','experiment protocol verification','actual company decision'];
const copy=value=>JSON.parse(JSON.stringify(value));
export function captureRecord(data,id,at=new Date().toISOString()){
 if(!recordIds.includes(id))throw Error('Unknown evidence record');
 const base={id,capturedAt:at,sourceURL:data.source,sourceHash:data.sha256,rows:data.rows};
 if(id==='source')return {...base,groups:data.groups.map(g=>({version:g.version,players:g.players}))};
 if(id==='limitations')return {...base,missing:[...unknown],provenance:data.attribution};
 return {...base,groups:data.groups.map(g=>({version:g.version,players:g.players,returned:g[id]})),analysis:compare(data.groups,id),method:'Unpooled normal approximation; 95% interval for two independent proportions'};
}
export function signHandover(state,data,at=new Date().toISOString()){
 if(!['gate_30','gate_40','defer'].includes(state.recommendation)||state.memo.trim().length<30)throw Error('Write a recommendation and at least 30 characters of evidence and uncertainty.');
 const records=state.pins.filter(id=>state.records?.[id]).map(id=>copy(state.records[id]));
 const snapshot={version:(state.handovers?.length||0)+1,signedAt:at,recommendation:state.recommendation,memo:state.memo.trim(),records,unrecorded:state.pins.filter(id=>!state.records?.[id]),missing:[...unknown],sourceURL:data.source,sourceHash:data.sha256};
 return {...state,submitted:true,handovers:[...(state.handovers||[]),snapshot]};
}
export function exportCase(state,data){return {title:'DARIA.EXE · Cookie Cats investigation',currentSource:{url:data.source,sha256:data.sha256,provenance:data.attribution},signedHandovers:copy(state.handovers||[]),legacyHandover:state.legacyHandover?copy(state.legacyHandover):null,draft:{recommendation:state.recommendation,memo:state.memo,records:copy(state.records||{}),attachedEvidence:[...state.pins]}};}
export {validRecord} from './evidence.mjs';
export function cameraFrame(vw,vh,x,y){const ratio=1280/624,width=Math.max(vw,vh*ratio),height=Math.max(vh,vw/ratio);return {width,height,left:Math.max(0,Math.min(width-vw,x*width/100-vw/2)),top:Math.max(0,Math.min(height-vh,y*height/100-vh*.74))};}
