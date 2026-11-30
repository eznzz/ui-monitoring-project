/* Optional reference adapter. Host supplies Leaflet, map instance and layers.
   No downloads, credentials, tile provider, clustering or geospatial business logic. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSLeaflet=api;})(globalThis,function(){
"use strict";
function connect(map,{container,onSelect=()=>{}}={}){
 if(!map||!container||typeof map.invalidateSize!=="function")throw new TypeError("Host map and container required");
 container.classList.add("umds-leaflet");
 const observer=typeof ResizeObserver==="function"?new ResizeObserver(()=>map.invalidateSize({pan:false})):null;observer?.observe(container);
 const resize=()=>map.invalidateSize({pan:false});container.ownerDocument.addEventListener("fullscreenchange",resize);
 const cleanups=new Set();
 function bindObject(layer,object){const handler=()=>onSelect(object,layer);layer.on("click",handler);const cleanup=()=>{layer.off("click",handler);cleanups.delete(cleanup);};cleanups.add(cleanup);return cleanup;}
 return {resize,bindObject,reset(bounds){if(bounds&&typeof map.fitBounds==="function")map.fitBounds(bounds);},destroy(){observer?.disconnect();container.ownerDocument.removeEventListener("fullscreenchange",resize);for(const cleanup of cleanups)cleanup();container.classList.remove("umds-leaflet");}};
}
return {connect};
});
