// YuuZFilm read-only development status service.
// Based on the manifest structure of ValoraFilm App Provider Extensions.
// Original project attribution: ValoraFilm. Package metadata declares ISC.
// No provider execution, source distribution, or build endpoint.
const summary={total:47,enabledInManifest:22,disabledInManifest:25,bundledDirectories:47,streamingBackend:false};
module.exports=function(req,res){
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET, HEAD, OPTIONS');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method==='OPTIONS'){res.statusCode=204;return res.end();}
  if(!['GET','HEAD'].includes(req.method)){res.statusCode=405;res.setHeader('Allow','GET, HEAD, OPTIONS');return res.end(JSON.stringify({error:'Read-only service'}));}
  const view=new URL(req.url,'https://localhost').searchParams.get('view');
  const payload=view==='health'?{status:'healthy',service:'yuuzfilm-valora-status'}:view==='providers'?{...summary,source:'ValoraFilm manifest snapshot'}:{status:'running',mode:'read-only',...summary,source:'ValoraFilm manifest snapshot'};
  res.statusCode=200;res.end(req.method==='HEAD'?'':JSON.stringify(payload));
};
