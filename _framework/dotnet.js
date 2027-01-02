//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(ke.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function A(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",R),d.addEventListener("close",j),function(){for(const e of l)u[e]=A(`console.${e}`,E,!0)}()}function T(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=A(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",R),d.removeEventListener("close",j),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function E(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function R(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function j(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){ke.preferredIcuAsset=C(ke.config);let e="invariant"==ke.config.globalizationMode;if(!e)if(ke.preferredIcuAsset)ke.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===ke.config.globalizationMode||"all"===ke.config.globalizationMode||"sharded"===ke.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}ke.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,ke.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=ke.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function C(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Me?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const M=class{constructor(e){this.url=e}toString(){return this.url}};async function S(e){if(Se&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,s=0;s<t.length;s++){const i=e.indexOf(t.charAt(s));-1!==i&&(r=o%4?64*r+i:i,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Re){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(ke.modulesUniqueQuery=o.substring(t)),ke.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),ke.scriptDirectory=(n=ke.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",ke.locateFile=e=>"URL"in globalThis&&globalThis.URL!==M?new URL(e,ke.scriptDirectory).toString():I(e)?e:ke.scriptDirectory+e,ke.fetch_like=U,ke.out=console.log,ke.err=console.error,ke.onDownloadResourceProgress=e.onDownloadResourceProgress,Me&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?ke.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(ke.isChromium=e.userAgent.includes("Chrome"),ke.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=M)}async function U(e,o){try{const t="function"==typeof globalThis.fetch;if(Re){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,k=/[a-zA-Z]:[\\/]/;function I(e){return Re||Se?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||k.test(e):P.test(e)}let O,$=0;const L=[],N=[],z=new Map,F={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},B={...W,manifest:!0},J={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},Q={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=ke.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,K(n),e.push(n),n}function K(e){V[e.behavior]&&z.set(e.behavior,e)}function X(e){We(V[e],`Unknown single asset behavior ${e}`);const o=z.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=ke.locateFile(o.name),F[o.behavior]){const e=me(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=le(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function Y(e){const o=X(e);return We(o,`Single asset for ${e} not found`),o}let ee=!1;async function oe(){if(!ee){ee=!0,ke.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Q[e.behavior]&&G(e)&&ke.expected_instantiated_assets_count++,!J[e.behavior]&&G(e)&&(ke.expected_downloaded_assets_count++,o.push(se(e)))};for(const o of L)t(o,e);for(const e of N)t(e,o);ke.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{ke.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),await ke.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(H[o.behavior])return"symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),ge(o)),void++ke.actual_downloaded_assets_count;if(o.buffer){if(!Q[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);ge(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!J[o.behavior]&&G(o)&&ke.expected_downloaded_assets_count--,!Q[o.behavior]&&G(o)&&ke.expected_instantiated_assets_count--},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{Ce||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),Promise.all(s).then(async()=>{Ce||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e})}catch(e){throw ke.err("Error in mono_download_assets: "+e),e}}}let te=!1;function ne(){if(te)return;te=!0;const e=ke.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?L.push(o):N.push(o),K(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,L.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&ke.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=C(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=pe(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...L,...N,...o]}async function re(e){const o=await se(e);return await o.pendingDownloadInternal.response,o.buffer}async function se(e){try{return await ie(e)}catch(o){if(!ke.enableDownloadRetry)throw o;if(Se||Re)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;const t="force-cache"===e.cache;if(o&&404==o.status&&!t)throw o;t&&(e.cache="reload"),e.pendingDownloadInternal=void 0,await ke.allDownloadsQueued.promise;try{return ke.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ie(e)}catch(o){if(t&&o instanceof Error&&"status"in o&&404===o.status)throw o;return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),ke.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ie(e)}}}async function ie(e){for(;O;)await O.promise;try{++$,$==ke.maxParallelDownloads&&(ke.diagnosticTracing&&b("Throttling further parallel downloads"),O=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&ke.config.remoteSources?ke.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ae(e,n);e.name===o?ke.diagnosticTracing&&b(`Attempting to download '${o}'`):ke.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=ue(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&ke.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);if(!o)return e;const t=("force-cache"===e.cache||"reload"===e.cache)&&"vfs"!==e.behavior&&"symbols"!==e.behavior;if(t&&"0"===o.headers.get("Content-Length"))throw new Error(`Failed to load resource '${e.name}': empty response`);if(H[e.behavior])return e;const n=await o.arrayBuffer();if(t&&0===n.byteLength)throw new Error(`Failed to load resource '${e.name}': empty response`);return e.buffer=n,++ke.actual_downloaded_assets_count,e}finally{if(--$,O&&$==ke.maxParallelDownloads-1){ke.diagnosticTracing&&b("Resuming more parallel downloads");const e=O;O=void 0,e.promise_control.resolve()}}}function ae(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=le(ke.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function le(e,o){return ke.modulesUniqueQuery&&B[o]&&(e+=ke.modulesUniqueQuery),e}const ce=new Set,de=new Set;function ue(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(ke.loadBootResource){const t=me(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:ke.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!ke.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),ke.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return de.add(e.name),t.response=t.response.then(o=>{var t;return ce.has(e.name)||("assembly"==e.behavior&&ke.loadedAssemblies.push(e.name),null===(t=ke.onDownloadResourceProgress)||void 0===t||t.call(ke,ce.size+1,de.size),ce.add(e.name)),o}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const fe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function me(e){var o;if(ke.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=fe[e.behavior];if(r){const o=ke.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!I(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function ge(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function pe(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function he(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=le(ke.locateFile(o),"js-module-library-initializer");ke.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}ke.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function be(e,o){if(!ke.libraryInitializers)return;const t=[];for(let n=0;n<ke.libraryInitializers.length;n++){const r=ke.libraryInitializers[n];r.exports[e]&&t.push(we(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function we(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Xe(1,t),t}}function ye(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=ye(e.config,t.config)),Object.assign(e,t)}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function Ae(){const e=ke.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){ke.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}_e(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ue),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=ke.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,ke.maxParallelDownloads=e.maxParallelDownloads||ke.maxParallelDownloads,ke.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:ke.enableDownloadRetry}let xe=!1;async function Te(e){var o;if(xe)await ke.afterConfigLoaded.promise;else try{if(xe=!0,Ae(),await he(null===(o=ke.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[ke.config]),e.onConfigLoaded)try{await e.onConfigLoaded(ke.config,Oe),Ae()}catch(e){throw _("onConfigLoaded() failed",e),e}Ae(),ke.afterConfigLoaded.promise_control.resolve(ke.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw ke.config=e.config=Object.assign(ke.config,{message:t,error:o,isError:!0}),Xe(1,new Error(t)),o}}function Ee(){return!!globalThis.navigator&&(ke.isChromium||ke.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Re="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,je="function"==typeof importScripts,De=je&&"undefined"!=typeof dotnetSidecar,Ce=je&&!De,Me="object"==typeof window||je&&!Re,Se=!Me&&!Re,Ue="/";let Pe={},ke={},Ie={},Oe={},$e={},Le=!1;const Ne={},ze={config:Ne},Fe={mono:{},binding:{},internal:$e,module:ze,loaderHelpers:ke,runtimeHelpers:Pe,diagnosticHelpers:Ie,api:Oe};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Ve(){return void 0!==ke.exitCode}function Be(){return Pe.runtimeReady&&!Ve()}function Je(){Ve()&&We(!1,`.NET runtime already exited with ${ke.exitCode} ${ke.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){Me&&(globalThis.addEventListener("unhandledrejection",eo),globalThis.addEventListener("error",oo))}let Qe,qe;function Ge(){Qe=ze.onAbort,qe=ze.onExit,ze.onAbort=Ke,ze.onExit=Ze}function Ze(e){qe&&qe(e),Xe(e,ke.exitReason)}function Ke(e){Qe&&Qe(e||ke.exitReason),Xe(1,e||ke.exitReason)}function Xe(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Ve())ke.diagnosticTracing&&b("mono_exit called after exit");else{try{ze.onAbort==Ke&&(ze.onAbort=Qe),ze.onExit==Ze&&(ze.onExit=qe),Me&&(globalThis.removeEventListener("unhandledrejection",eo),globalThis.removeEventListener("error",oo)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=ke.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(ke.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){ke.allDownloadsQueued.promise_control.reject(e),ke.allDownloadsFinished.promise_control.reject(e),ke.afterConfigLoaded.promise_control.reject(e),ke.wasmCompilePromise.promise_control.reject(e),ke.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Ce&&ke.config&&(ke.config.logExitCode?ke.config.forwardConsole?T("WASM EXIT "+e):y("WASM EXIT "+e):ke.config.forwardConsole&&T())}(e,o),function(e){if(Me&&!Ce&&ke.config&&ke.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}ke.exitCode=e,ke.exitReason||(ke.exitReason=o),!Ce&&Pe.runtimeReady&&ze.runtimeKeepalivePop()}if(ke.config&&ke.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Re)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(e,o)}})(),o;Ye(e,o)}function Ye(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Me)throw Re?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function eo(e){to(e,e.reason,"rejection")}function oo(e){to(e,e.error,"error")}function to(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Xe(1,o))}catch(e){}}!function(n){if(Le)throw new Error("Loader module already loaded");Le=!0,Pe=n.runtimeHelpers,ke=n.loaderHelpers,Ie=n.diagnosticHelpers,Oe=n.api,$e=n.internal,Object.assign(Oe,{INTERNAL:$e,invokeLibraryInitializers:be}),Object.assign(n.module,{config:ye(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"d203efbcc95e6e682202de9bfe890a1bfd20a3f9",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Ve,is_runtime_running:Be,assert_runtime_running:Je,mono_exit:Xe,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:oe,resolve_single_asset_path:Y,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:re,invokeLibraryInitializers:be,isDebuggingSupported:Ee,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(ke,l)}(Fe);let no,ro,so,io=!1,ao=!1;async function lo(e){if(!ao){if(ao=!0,Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),ze||We(!1,"Null moduleConfig"),ke.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Fe.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(ze,o),ve(ze,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ve(ze,e)}await S(ze)}}async function co(e){return await lo(e),ke.config.exitOnUnhandledError&&He(),Ge(),async function(){var e;await Te(ze),ne();const o=uo();(async function(){try{const e=Y("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Me&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();ke.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Se?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,ke.wasmCompilePromise.promise_control.resolve(n)}catch(e){ke.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await oe()}catch(e){Xe(1,e)}},0);const t=await Promise.all(o);return await fo(t),await Pe.dotnetReady.promise,await he(null===(e=ke.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Oe}()}function uo(){const e=Y("js-module-runtime"),o=Y("js-module-native");if(no&&ro)return[no,ro,so];"object"==typeof e.moduleExports?no=e.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),no=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?ro=o.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),ro=import(/*! webpackIgnore: true */o.resolvedUrl));const t=X("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?so=t.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),so=import(/*! webpackIgnore: true */t.resolvedUrl))),[no,ro,so]}async function fo(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(Fe),o(Fe),c&&c.setRuntimeGlobals(Fe),await n(ze),ke.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(ze,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),ze)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Ce&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);ze.config=o,ze.wasmModule=e.wasmModule,ze.wasmMemory=e.wasmMemory,ze.handlers=e.handlers,io?ke.diagnosticTracing&&b("mono config already received"):(ye(ke.config,o),Pe.monoThreadInfo=t,Ae(),ke.diagnosticTracing&&b("mono config received"),io=!0,ke.afterConfigLoaded.promise_control.resolve(ke.config),Me&&o.forwardConsole&&void 0!==globalThis.WebSocket&&ke.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await ke.afterConfigLoaded.promise,function(){const e=ke.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)K(o),q[o.behavior]&&N.push(o)}();const e=uo(),o=await Promise.all(e);return globalThis.name="em-pthread",await fo(o),ke.config.exitOnUnhandledError&&He(),Ge(),Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),await S(ze),await oe(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:ze.handlers,wasmMemory:ze.wasmMemory,wasmModule:ze.wasmModule}})),ze}().catch(e=>Xe(1,e));const mo=new class{withModuleConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,o){try{return ye(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ye(Ne,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),ye(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,ye(Ne,{environmentVariables:t}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),ye(Ne,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),ye(Ne,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),ye(Ne,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),ye(Ne,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ye(Ne,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ye(Ne,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ye(Ne,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return ke.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lo(ze),await Te(ze),ne(),D(),oe(),await ke.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await co(ze),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}async runMain(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Xe(1,e),e}}},go=Xe,po=co;Se||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Se||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Se||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Re&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),mo.withConfig(/*json-start*/{
  "mainAssemblyName": "ProfessionalHub",
  "resources": {
    "hash": "sha256-1XURbD6PX4J5DiJrm1Bc5aOCreGVl+Z26CS2OTX2Il4=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.816pn5h37b.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.er77secmon.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.qdg56jaw05.wasm",
        "hash": "sha256-0ot1omVhjrnrqWY3wAYV5gOWp7cgOdDM+GCT/7D5fAg=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.5lgyv9xn0b.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.xyuimhy3ww.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.h0en30vv0c.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 44112,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.vyyy9pol73.wasm",
        "hash": "sha256-h1Jht/9TRzAoUOdZn6oiNl9IR+Lu8L4TnTOWKVS0OcY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2569808,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.w9qenk3tpj.wasm",
        "hash": "sha256-hDOMvdIDIUoWPQZXbh9j4kmdk0SKsINBiCP6vaURCbQ=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "payloadSize": 4207184,
        "virtualPath": "DocumentFormat.OpenXml.wasm",
        "name": "DocumentFormat.OpenXml.qk4zr8u8b2.wasm",
        "hash": "sha256-6vw6WM1mlNpQKLD5hUonSrGKBi0bM8GLv9xMu/wSCsQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 264784,
        "virtualPath": "DocumentFormat.OpenXml.Framework.wasm",
        "name": "DocumentFormat.OpenXml.Framework.7p1pp9azwt.wasm",
        "hash": "sha256-27G/HDDJYeNbHY8ohskPu4Duwba6Q8a0W81XZAo5+5s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 163408,
        "virtualPath": "ExcelDataReader.wasm",
        "name": "ExcelDataReader.kcj8qtckao.wasm",
        "hash": "sha256-9MHQYcX818IoWcwavWz3kbeYuaYB2KXJ/rzu8rZo1Ak=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "b2xtranslator.Abstractions.wasm",
        "name": "b2xtranslator.Abstractions.0tw462i83q.wasm",
        "hash": "sha256-7FIhux/zzn21e3YtGnWH4NOidmHA8CXFuNuzmMvBSPA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45136,
        "virtualPath": "b2xtranslator.CompoundFileBinary.wasm",
        "name": "b2xtranslator.CompoundFileBinary.aq4g7p0zd4.wasm",
        "hash": "sha256-DlnHfYmCkBTbyJKtEDTTypW6H//qfhMyI2JPxLaeotk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 395856,
        "virtualPath": "b2xtranslator.wasm",
        "name": "b2xtranslator.ltu29ryhgb.wasm",
        "hash": "sha256-d6KZLsdr3mWzd1ZzB8OM7KvG/e9RmsWW0pVhRLlFW7A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 114256,
        "virtualPath": "b2xtranslator.doc.wasm",
        "name": "b2xtranslator.doc.pfn1064dz9.wasm",
        "hash": "sha256-5YSddmt/s8hmrt1yBqXXepl5JoNqfwRjDsnT8qH1YU8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 133712,
        "virtualPath": "b2xtranslator.txt.wasm",
        "name": "b2xtranslator.txt.o9pxevyhze.wasm",
        "hash": "sha256-LAj2Whww9P5whEersubCXzCDghAiYxLOj6fGqZ0dAV8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 310352,
        "virtualPath": "Google.Protobuf.wasm",
        "name": "Google.Protobuf.xzgdk0ihuc.wasm",
        "hash": "sha256-s3Q2I5jetwuWZ8sTcO0cJ7QHUDB3zTm+VxAgCvHtRW4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 321104,
        "virtualPath": "Microsoft.Agents.AI.wasm",
        "name": "Microsoft.Agents.AI.wu0etzyezi.wasm",
        "hash": "sha256-2ES4clfAiF5ODfcgjVlMTMRyYCj9ej8zR/pssmGxRq8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 206416,
        "virtualPath": "Microsoft.Agents.AI.Abstractions.wasm",
        "name": "Microsoft.Agents.AI.Abstractions.zxikz28tqp.wasm",
        "hash": "sha256-56foQ9kwjHBRhJ4Coq6eZSU6g8ucoLqynz5kN5sj0AU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31312,
        "virtualPath": "Microsoft.AspNetCore.Authorization.wasm",
        "name": "Microsoft.AspNetCore.Authorization.dcrneztbb6.wasm",
        "hash": "sha256-00tPZvRRCwmOe9cubeJ5nQ0BLy5MWgOTy9RJEm4HG4E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 290384,
        "virtualPath": "Microsoft.AspNetCore.Components.wasm",
        "name": "Microsoft.AspNetCore.Components.78j0wu10y2.wasm",
        "hash": "sha256-qTYjY7Hu0s/FstbRH5i+Pqf8XTlswq5dj3+V7dtL1zc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19536,
        "virtualPath": "Microsoft.AspNetCore.Components.Authorization.wasm",
        "name": "Microsoft.AspNetCore.Components.Authorization.cdwprc06hz.wasm",
        "hash": "sha256-IJuoRbq9AN0Gsx1lJpsnQZrQPLDV8jk0d1sDEy82TYA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 25680,
        "virtualPath": "Microsoft.AspNetCore.Components.Forms.wasm",
        "name": "Microsoft.AspNetCore.Components.Forms.9wonquvdea.wasm",
        "hash": "sha256-yZ/s8un3VJpeuCTUeuZINcjWNPdHaSw1IFZAhifpWhM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 90704,
        "virtualPath": "Microsoft.AspNetCore.Components.Web.wasm",
        "name": "Microsoft.AspNetCore.Components.Web.k8y5vd7jhv.wasm",
        "hash": "sha256-lD9eJDgm2t1/ekzAJAXVsWMZXVA35RAhGbbXfDzpirw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 127056,
        "virtualPath": "Microsoft.AspNetCore.Components.WebAssembly.wasm",
        "name": "Microsoft.AspNetCore.Components.WebAssembly.ym63mhraig.wasm",
        "hash": "sha256-ptFdT1plhkbtNK9+mvA6jugRIWAOaOxYOiTe4+9ePTo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Microsoft.AspNetCore.Metadata.wasm",
        "name": "Microsoft.AspNetCore.Metadata.3op3kndvka.wasm",
        "hash": "sha256-s4RRujtAHWgYd2x16X6GTj3+Y5NQxeShrJSvOflsqVA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 70736,
        "virtualPath": "Microsoft.Extensions.AI.wasm",
        "name": "Microsoft.Extensions.AI.zgq9q7pu9y.wasm",
        "hash": "sha256-vSuPnW0b5DSbuh3nJGFs6mqmdK9clithh259rPV4A5Q=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 500304,
        "virtualPath": "Microsoft.Extensions.AI.Abstractions.wasm",
        "name": "Microsoft.Extensions.AI.Abstractions.zzp6c92ns5.wasm",
        "hash": "sha256-4QZyUDWzPgTISbzwPX6BdGtBiEaWYU8LOVYhnfvSZbk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13392,
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.cw0o5emlm8.wasm",
        "hash": "sha256-jNfyrWCP4nUKZk3r9qdFoKM1cHx63PVxTJJdAhUcWNU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23632,
        "virtualPath": "Microsoft.Extensions.Configuration.Binder.wasm",
        "name": "Microsoft.Extensions.Configuration.Binder.9gjh0wh220.wasm",
        "hash": "sha256-uYy/W866CLNE0Q3mJ2STq4SE7IyRkvQztM6Sa1XzMu0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10320,
        "virtualPath": "Microsoft.Extensions.Configuration.Json.wasm",
        "name": "Microsoft.Extensions.Configuration.Json.oi7199nf6i.wasm",
        "hash": "sha256-sIaqrIjtgGHCCrIkdXBUlR29vbJcpoM+nfyr1UcNtI0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 53840,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.u3um3qyhlu.wasm",
        "hash": "sha256-FtPuqCE0LG+pv8UqGpY9FDq5AbsndUDEPlACmL9Cc+4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "Microsoft.Extensions.Diagnostics.wasm",
        "name": "Microsoft.Extensions.Diagnostics.2ntskssn9e.wasm",
        "hash": "sha256-Dol9hrlw1PckMykUiWT2Iyp3oejmeNmDjVA8Hc7VbcM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.o1w6v9vh8t.wasm",
        "hash": "sha256-RKUfWC3jYY7ppj5oKk3kMXkU7gM2mcpEQXWtgi7tgxw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Microsoft.Extensions.Options.ConfigurationExtensions.wasm",
        "name": "Microsoft.Extensions.Options.ConfigurationExtensions.8ajbk2vsa3.wasm",
        "hash": "sha256-YAImC84I6GFEONPRRzobLxav+sO4t+MOTGzVdU+LWAk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 48208,
        "virtualPath": "Microsoft.JSInterop.wasm",
        "name": "Microsoft.JSInterop.1k3o2d8iii.wasm",
        "hash": "sha256-/0F+yEj1f6PfoDh2RYwL6o77EYpqrkYA7XHzB3zE2J8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "Microsoft.JSInterop.WebAssembly.wasm",
        "name": "Microsoft.JSInterop.WebAssembly.vsu9vce2ir.wasm",
        "hash": "sha256-0WxRp5NO68Giip3DsX8xZJzmkOwR3LumtvcYBTMCHDM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 314960,
        "virtualPath": "Microsoft.ML.Tokenizers.wasm",
        "name": "Microsoft.ML.Tokenizers.43z2ywr3bq.wasm",
        "hash": "sha256-IHBSgcZh1jEJsEgCIy+TQ7cqHzVKA62Wa7wMONLzhGs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 423504,
        "virtualPath": "OllamaSharp.wasm",
        "name": "OllamaSharp.a0rcpwpf1k.wasm",
        "hash": "sha256-upx9yrXcwg1Tzo34MpvRcXnCXT+JnBTBD+8gwefLCAk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 31824,
        "virtualPath": "UglyToad.PdfPig.Core.wasm",
        "name": "UglyToad.PdfPig.Core.ckoc55xjuj.wasm",
        "hash": "sha256-pM83VDOWGZeqVcjWsgZW1ncnVd+fVFlkTUXAy74uza8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20560,
        "virtualPath": "UglyToad.PdfPig.DocumentLayoutAnalysis.wasm",
        "name": "UglyToad.PdfPig.DocumentLayoutAnalysis.6mtu0w7s53.wasm",
        "hash": "sha256-buHTxYqiroAFaBgCAUF9PB2vW9pqRuvD3ql8v3hEq+E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1031248,
        "virtualPath": "UglyToad.PdfPig.Fonts.wasm",
        "name": "UglyToad.PdfPig.Fonts.367sp9zwun.wasm",
        "hash": "sha256-tT9qoYV4kjLWO5ulKTb2yomwtbNrtFVNvZGNKqQmIoc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "UglyToad.PdfPig.Package.wasm",
        "name": "UglyToad.PdfPig.Package.o5h7ae76ir.wasm",
        "hash": "sha256-nIQ3meUZEG1YnZpHoIaQXDqVDVehQWdOHjMvu+1SQ4Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 20048,
        "virtualPath": "UglyToad.PdfPig.Tokenization.wasm",
        "name": "UglyToad.PdfPig.Tokenization.j394pe0mf7.wasm",
        "hash": "sha256-DzhNkRgfRaEmV2BsfP3+LTRqU0HO1ZAKHafjTjQT6vM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 42576,
        "virtualPath": "UglyToad.PdfPig.Tokens.wasm",
        "name": "UglyToad.PdfPig.Tokens.vlo48jpjdd.wasm",
        "hash": "sha256-k9mSpK5HC5kxqrbzfOxAFuG0/WYoJAemFA7DedeyCWs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 3945552,
        "virtualPath": "UglyToad.PdfPig.wasm",
        "name": "UglyToad.PdfPig.d8o03sx7d3.wasm",
        "hash": "sha256-rR11qB0IWzRdR1Zmk9+gyBw3vn/L7CqOVu3v+3urdZ8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 88656,
        "virtualPath": "PdfSharp.Charting.wasm",
        "name": "PdfSharp.Charting.bvm0lgyc6b.wasm",
        "hash": "sha256-xwjCYY+nMEoapL4W4M3L4V3cLbgESPl+pr1JEwFNFOs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 33872,
        "virtualPath": "PdfSharp.Quality.wasm",
        "name": "PdfSharp.Quality.frndqlyq52.wasm",
        "hash": "sha256-iycjTMHXfGFCyqxhuBiksVTR/reamRPVuy019TB1IMY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 149072,
        "virtualPath": "PdfSharp.Snippets.wasm",
        "name": "PdfSharp.Snippets.4le5zeyz9y.wasm",
        "hash": "sha256-6EsSN7ssj2y8ppq5GSu9K7BG3ATzKusdt66WbRK/zfU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "PdfSharp.System.wasm",
        "name": "PdfSharp.System.91e91o1cli.wasm",
        "hash": "sha256-sz+5XhHL3CH2ZCqA4Y98+6iYukG/ccToGo9zysYYKaU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 421456,
        "virtualPath": "PdfSharp.WPFonts.wasm",
        "name": "PdfSharp.WPFonts.mnd2jncdal.wasm",
        "hash": "sha256-Xp9mMroL37nx5MC052lnCa2cgDMJN4EQEOVUbLLqrmY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 761424,
        "virtualPath": "PdfSharp.wasm",
        "name": "PdfSharp.s69664j9pi.wasm",
        "hash": "sha256-BDqIwY69WaluTttvMKMgk/K/YF3G22i0LoKu6yaO2vs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 295504,
        "virtualPath": "protobuf-net.wasm",
        "name": "protobuf-net.ke63h7fthi.wasm",
        "hash": "sha256-LKA44f0wf8QPwKFSzcFbzWUx7J32peXZru5kawJgqmk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 313424,
        "virtualPath": "protobuf-net.Core.wasm",
        "name": "protobuf-net.Core.517lflcmsh.wasm",
        "hash": "sha256-2TlN+mlULYRteBhDUcycPsyQh3VWJbKfUmqiWuVZLrU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4454480,
        "virtualPath": "Radzen.Blazor.wasm",
        "name": "Radzen.Blazor.svktozipsw.wasm",
        "hash": "sha256-CA1wXkif2eDEuNlpvC3RODWssdxQyADXaF3tpYDailg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Formats.Nrbf.wasm",
        "name": "System.Formats.Nrbf.9llm3x5i9l.wasm",
        "hash": "sha256-MxJLQpho08OPjmuzOw904teJWb5hoe6EK11ublX69ao=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 61520,
        "virtualPath": "System.IO.Packaging.wasm",
        "name": "System.IO.Packaging.hml0o3bnc1.wasm",
        "hash": "sha256-hx6bxOscItDKkxH2IdfPNcLm/g95sUFiA85KvByHHdU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 308816,
        "virtualPath": "YamlDotNet.wasm",
        "name": "YamlDotNet.6ep1fu5orw.wasm",
        "hash": "sha256-zi39YF/LGogygPPqrn+UkTJuJIYRO72dkvixUNs1kOo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 286288,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.8mu5pu5hon.wasm",
        "hash": "sha256-QKtF2u6sJ/srA1YdTVVXUWEgMDdudr0FfS1UoaA2I6s=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7248,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.gc35sfku6e.wasm",
        "hash": "sha256-MJg3hmBBh09NgaPJCi2P/DrDeGiwopJqXR/i/p5JLlc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.9olfd5tdyt.wasm",
        "hash": "sha256-h3P+i7/wALvtF6slBdrsX7KyYQpGy+HJvrTiuBJWH6o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 8272,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.ynojphq9gf.wasm",
        "hash": "sha256-noDH3V6fbKZJe4jRA+a/Q2r1DsNI+7EidGOBWf+/FBg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 34896,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.2mv8nhqjxj.wasm",
        "hash": "sha256-9vIjPtFwIAvxu5hf+NTxknIR80sKyltx75Sl3KARZY4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 28752,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.xxojqfq8xm.wasm",
        "hash": "sha256-+2SFkAX7+wWdWBSyx7pUKthfdLEUM906+ulISOg0EKI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.71x20mnpk2.wasm",
        "hash": "sha256-RSSJV8/UlCCMETwrJrHbr04AwJc6cC5PNJ5V2prIQ1k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.hyk141yo57.wasm",
        "hash": "sha256-WWjJny3XnG4V/h538eRKJWcboRBeNk+FHlSUJxQx9Ow=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 126544,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.jowonbsxb7.wasm",
        "hash": "sha256-jcHYBSZ4lsi87QSh5HTY49ApbrTFgi01yWjxCsKuw2M=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16464,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.poer7cjwop.wasm",
        "hash": "sha256-5zXHAhGF8oiaqEJ2o9w3ezijkswxHsxZ5KfUQ5P8Ot4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.yiaoe670o4.wasm",
        "hash": "sha256-tp5mkBfUpvOHkbSwJo3QcLKYppCx67QungkyHEK7OeQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 64080,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.1r4cvx0krc.wasm",
        "hash": "sha256-DUYK975jPLAAI7WNbdB+42iU/JEoXu8HLoVmVvp1tEo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 23120,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.hxh91ieiog.wasm",
        "hash": "sha256-BUz7U0t2trtpjazxYS14zUW9X2RDr8Ts+dFGcra+SsI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.z6exx5z8c3.wasm",
        "hash": "sha256-5RS890rxcNbbkNpEOFr5JfN3LYuGBvAU1MwBxalaCDA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 112720,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.l2qyvsu3q5.wasm",
        "hash": "sha256-gziWtYfAFw+078i7znSokHBoULBdXjxBXr/kem2NTL0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.61eo8296i1.wasm",
        "hash": "sha256-9kKpdbA3/SalWYkkw5jubd10tyP7rjk7BXpnZlpE5XM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.9ulo7yxeg3.wasm",
        "hash": "sha256-kUPzD+ZrXJFdGWng994BjI0iPnFXthH2ZZr2n4ZrhG4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.4kd4j9tnzz.wasm",
        "hash": "sha256-XJv673tkp5Wl3cJPZQmW5Lv7HE65+qosJUiZ1SXoXCI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.n9ayaqszn3.wasm",
        "hash": "sha256-e9q4wM8099F2pIZQUzZkqhG4FY9xSDUJbkGAPKLYFSw=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 155216,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.whmkc7n9qa.wasm",
        "hash": "sha256-HJl2e1EFQVTI48caIUrFHy6ucbnYe8Oa3YM02XWl3XM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.ile0r02oia.wasm",
        "hash": "sha256-GpstXZ/u38LFDTKMyOHJy1T7+irDfT7Q50+XJL1WaOY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.i0476o096s.wasm",
        "hash": "sha256-7onLYvemn3iCU6d2/yxVic3IIrnxTSa7C59Wb3vHCOg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.ex7fyabw5w.wasm",
        "hash": "sha256-4k8vkGd0IhlobIJ62aWqrG4jaXmKj+UXmDZpvlGJMLc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.xgho4evb15.wasm",
        "hash": "sha256-cZrBK9sfDYYVkylVjHaJy2bQkbINAOTWnzQiL7F9eR4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.tsnydstgaq.wasm",
        "hash": "sha256-/ZnK9O+pM5Ygf6xKf3JjMHdX4CjqgBOd+3yKzrfXE8w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 137296,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.jcndopa6xa.wasm",
        "hash": "sha256-c/O/gA/ttt1e5YZk1/LFKzptApHAw691Wi+jzRqTcyA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.490y3jikhs.wasm",
        "hash": "sha256-OJuzZVp+IgC30n+W3gF78PpcAov0gvmP5NvHA/xAPTk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 451152,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.88bqwbg8b5.wasm",
        "hash": "sha256-qBgSEQ4b6PaEFZjVO8tECKbKgxrxcSwhtNAPMzvPcec=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 56912,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.hfzramgwfp.wasm",
        "hash": "sha256-HU466A0gRgl7HRGn3/Yq1hxr0R15JcJcGCo3N18g4RA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 172112,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.buv9xzc0hx.wasm",
        "hash": "sha256-c/bCrVSDBVITiVhNYHkXH0MlQUhhfK5GfZXjyxL8O4E=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.zbkaxsee9u.wasm",
        "hash": "sha256-kWml1OWkR66QuuaNjY9lzrt6E6rzDcrIb/T08xMxN7U=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.0kpei4s3kr.wasm",
        "hash": "sha256-4NpCabDd5kBwufswM+eF5dVGIX1zexbSxPkRX4POF/4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 184912,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.thamq17qsb.wasm",
        "hash": "sha256-ocw4wc/eKQw6C9baKmzqlJ+3Z8edcPh6kchTAI8PTaI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.ht5tuiftgx.wasm",
        "hash": "sha256-S6eXqYB6VNzR4Gy6DOBxhJrQTOC0qyX1NZJBbbSK+zY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 7760,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.dbmcfvpa6c.wasm",
        "hash": "sha256-B6nvlZ960AWFbgSQP7SEJANta+4J57Q4+prYQ7HasrU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.vp9n1v1ki0.wasm",
        "hash": "sha256-8x3yD1Fk8XgTCjOyLjVcYeYD2nqSJ2d5z56TG0rVomU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 74320,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.lv8gjzohbt.wasm",
        "hash": "sha256-D1DO86Dekw2ggjlz5SGnGFfQ7peuBZOYQ7d6JqrFggU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 45136,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.gheo0w8rh8.wasm",
        "hash": "sha256-VB8ADPtb7WlRkfDFsu6643sar3hGaXwlyMAtaCdOyIk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 1189456,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.ywxlvvg4hz.wasm",
        "hash": "sha256-8vma3ezCk9JzhfCErrC4SdiofXaYb3r6TA6XkVFmho8=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.9rvt6gnefa.wasm",
        "hash": "sha256-+8N9xfRjGX2NMpmbQXeUm4WgM/thVW/+Kt0VNZeX1zE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.6ce0w738z0.wasm",
        "hash": "sha256-auuOB6NTtoSLKQ5mKtEL8SUcPhGCtib9KjuA6xnpz7w=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.c4skb37m9s.wasm",
        "hash": "sha256-pG3bkIuYUfSuzNQPcOoHe3sWjCC9EejzvUI+KLCtY04=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 26704,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.yx0gti4c6f.wasm",
        "hash": "sha256-OpK0Nr96dCT2qcz4u5l9wCOWGdthfmyPzsy911QJG/A=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.iiex3vp0m5.wasm",
        "hash": "sha256-uhYR9VC3kxBJRPKVWkgtu6rBubvLkurNRGrksFjj2UA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.sr89uhdxxa.wasm",
        "hash": "sha256-qGbfxiXRlD5p0+RlC1Xwzw3qTtyMacm8NQcECJ9dsSM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.195i3y0x56.wasm",
        "hash": "sha256-FdZWl6KSPLRk1LuP64PH0EDE79WWONX3NrUEHqI4oJA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 112208,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.swvqadyysz.wasm",
        "hash": "sha256-9J3FpMfY+pD62vRyeTwrlyo+ydcsdCoLb9loucgA5jk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.q0kes8llhz.wasm",
        "hash": "sha256-2qgxTk9GAkY5zWv95FTx+PmyeATeUXdAkCzzjgXLjbI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.7gs7kxet41.wasm",
        "hash": "sha256-OZzyuJPrshTX1rA7+VPdeQOvBU0d/I3cEwR1TQCEeL0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 16976,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.dmo0diqmrg.wasm",
        "hash": "sha256-pVFp2ROJISVHI4Oq46XYSAV7BxoGzhR7TS2yHnUmgg4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.zocho1cny7.wasm",
        "hash": "sha256-g5boderMmbZyCgEoOd2GIvt8vkKge1lPtw1p73Bi9Cg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.co5hzlud2c.wasm",
        "hash": "sha256-BDJ0Zr9b68nN38+d10CjjNSU+0uhFxChB5R+J2+3EVs=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.ag9nhox4qa.wasm",
        "hash": "sha256-Zk8g2g+Z2sqRBoOJEtg+3tGuMrQZ/I7vBGG2A5dHhqk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 57424,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.2uj8n09iit.wasm",
        "hash": "sha256-ap0BMFoDtl50LBJeiDKCckQmQX32lEz0C17PZrWuMIc=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 699472,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.2j7cm91euh.wasm",
        "hash": "sha256-4iQrLI3LNNus37HQ5wQY+0VhgBA15x8fE0iqmS1OTFA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.ek17p6am4s.wasm",
        "hash": "sha256-UkvWt6U5g82ZxB0jiqo49x8EjOK7LF1Y/umwDrschRI=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 32336,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.yzj5we1as9.wasm",
        "hash": "sha256-fpyqafAbC0QQrh/nm4Qz/Y43SXh76YlBQdMXa6sg1Go=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 506448,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.m3esaek4mz.wasm",
        "hash": "sha256-YrgBwO7BodpagYy1xlUoAl7KH2rr25nwuY5HGDgXYmg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 268368,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.6j25esfkpr.wasm",
        "hash": "sha256-Ekoo6HTmxhc+xnZHBdhCoDdTRKzIPNDcQzsygm/O0cM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 19024,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.ib08t6qoqg.wasm",
        "hash": "sha256-nmjE24q4e8xO6bEL0x1ZHYN04JUHkRd7PzF2wzkqfc0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.o11q7ls4n2.wasm",
        "hash": "sha256-NN08ljp457f8KETOdAQOPwkPYL7EVivdOtkk4G9K8W0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.eyfc594hgn.wasm",
        "hash": "sha256-xkRTfihFqu1M58KysA8LfvCVBK49aMTcaYdEruEU6UM=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 10832,
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.1yc53pj7yj.wasm",
        "hash": "sha256-N1gFmnTNvLLHi9jNuiGS7E2BNukzsS3wFrGjQ+C9DCk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4176,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.534ec4df8d.wasm",
        "hash": "sha256-z0fyOcP8R8aMowHeAE9txTWFJTgfgqBkPaaf9aUNWKg=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.ua74ghv7q8.wasm",
        "hash": "sha256-Cl79r/vVuWOViJD8qvEb9ax7yH6BNCVTgs5+eQG/0zE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.89rf7cpnol.wasm",
        "hash": "sha256-RGGFlhFhF+2/xs6pvNrAeuGCRz2SdeKRZzc396nyoIo=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.e5r0slvqib.wasm",
        "hash": "sha256-cgnBUUWzPXA5aQ5yGR2AwKPnXORjGycHsF7MH0vMUZ4=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.wasm",
        "name": "System.39daekcuv4.wasm",
        "hash": "sha256-acAtsL5QPwyqiXCwBuouC6GznfXzdKlfi7qBwOaZJyA=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 9296,
        "virtualPath": "CanonicalInfrastructure.Yaml.wasm",
        "name": "CanonicalInfrastructure.Yaml.bzs51g1o2v.wasm",
        "hash": "sha256-9xJrp0PlEJ9X9LihRovlq1SfTyfqhoYIlu7WN9rexjE=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 102992,
        "virtualPath": "CanonicalWorkspace.wasm",
        "name": "CanonicalWorkspace.5bdkmk1jtl.wasm",
        "hash": "sha256-Yfb1HKK8Rs9/wLc3D6jTE+KRm9qvCLalAPL6wpjAinY=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 84560,
        "virtualPath": "OmniFlow.MAF.Agents.wasm",
        "name": "OmniFlow.MAF.Agents.k5v7axepib.wasm",
        "hash": "sha256-eCcq1GRtrSMDXEAga+YUhgUBWPJ2Aj0ncRspu+G5Z9Y=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 83536,
        "virtualPath": "OmniFlow.MAF.Agents.Razor.wasm",
        "name": "OmniFlow.MAF.Agents.Razor.pcim5mta3k.wasm",
        "hash": "sha256-l2xvNxKc9+WAJ0qYvmbJgvy3Qs6IlSWVMf842qgMUtU=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 44112,
        "virtualPath": "OpenExamSuite.Core.wasm",
        "name": "OpenExamSuite.Core.2v7t1oup4a.wasm",
        "hash": "sha256-8hEety7YwpniTFh8TlyRG2ZKwDIUzlGU/45+9z4xe6k=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 659024,
        "virtualPath": "OpenExamSuite.ExamIO.wasm",
        "name": "OpenExamSuite.ExamIO.wlsqjk6ux9.wasm",
        "hash": "sha256-rEl2CouqMz2TFVRQa5soRNl7svvkiiSS6b/14opbl/o=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 6224,
        "virtualPath": "OpenExamSuite.Logging.wasm",
        "name": "OpenExamSuite.Logging.kafovplj4i.wasm",
        "hash": "sha256-bPbszmxO9195UpaqfHo1q6IuB4ffZJp8ilu/7G0hozk=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 12880,
        "virtualPath": "ProfessionalHub.AI.PortableRuntime.wasm",
        "name": "ProfessionalHub.AI.PortableRuntime.9f3j3m4yhy.wasm",
        "hash": "sha256-FVOeq+3e6+Qi7a+2M1O7Lnj18sUrs1uo6C7IYiEAuUQ=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 132176,
        "virtualPath": "ProfessionalHub.Core.wasm",
        "name": "ProfessionalHub.Core.90gc4hp1vn.wasm",
        "hash": "sha256-CRQG1yUpsaYTMNiIEEYClexlKGsSJm7lA+s5fnqQFZ0=",
        "cache": "force-cache"
      },
      {
        "payloadSize": 2798160,
        "virtualPath": "ProfessionalHub.wasm",
        "name": "ProfessionalHub.imbz1b4kn6.wasm",
        "hash": "sha256-mhLAZnfYcwdq8zT3FnekovvdruRnZxePGHfn7JjkwjA=",
        "cache": "force-cache"
      }
    ],
    "satelliteResources": {
      "de": [
        {
          "payloadSize": 3664,
          "virtualPath": "PdfSharp.Charting.resources.wasm",
          "name": "PdfSharp.Charting.resources.co8t56kum8.wasm",
          "hash": "sha256-1HEsC7y+/VaD5D20/ifOK0nyGc/rpaVIiGtOjlycyZc=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 4176,
          "virtualPath": "PdfSharp.resources.wasm",
          "name": "PdfSharp.resources.jmog5vhe7z.wasm",
          "hash": "sha256-VY7PraBQ8CbtXLtEZv2mjNgsfMW+CXOMV5aT2nUlJ14=",
          "cache": "force-cache"
        },
        {
          "payloadSize": 64080,
          "virtualPath": "Radzen.Blazor.resources.wasm",
          "name": "Radzen.Blazor.resources.xiuphokaq2.wasm",
          "hash": "sha256-yTcz4Q6D9fIw783uPVW2W4nnWBgghGqM8sgrFd7+m4I=",
          "cache": "force-cache"
        }
      ],
      "es": [
        {
          "payloadSize": 63568,
          "virtualPath": "Radzen.Blazor.resources.wasm",
          "name": "Radzen.Blazor.resources.4wzkwaa2p8.wasm",
          "hash": "sha256-tJqpNQDim+QebLdv8vT9lIc/OXKIw/o582HH+baxeFQ=",
          "cache": "force-cache"
        }
      ],
      "fr": [
        {
          "payloadSize": 65104,
          "virtualPath": "Radzen.Blazor.resources.wasm",
          "name": "Radzen.Blazor.resources.s7zvwdenka.wasm",
          "hash": "sha256-CNgrsREpnGxmYQVJuONk9+LGlKVSsY+ND04PGEIPqVU=",
          "cache": "force-cache"
        }
      ],
      "it": [
        {
          "payloadSize": 64080,
          "virtualPath": "Radzen.Blazor.resources.wasm",
          "name": "Radzen.Blazor.resources.wqprtzy3lb.wasm",
          "hash": "sha256-6Lt0ouDEcNXSQw+bXU57m/icAAOnxYH9qXuflWMm01o=",
          "cache": "force-cache"
        }
      ],
      "ja": [
        {
          "payloadSize": 65616,
          "virtualPath": "Radzen.Blazor.resources.wasm",
          "name": "Radzen.Blazor.resources.2awasabpio.wasm",
          "hash": "sha256-FkoEtkd0qfqSK5lraS2DI3MSTRYeg2zvI+TgfXg6Pyk=",
          "cache": "force-cache"
        }
      ]
    }
  },
  "debugLevel": 0,
  "appsettings": [
    "../appsettings.json"
  ],
  "globalizationMode": "sharded",
  "extensions": {
    "blazor": {}
  },
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Microsoft.AspNetCore.Components.Routing.RegexConstraintSupport": false,
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": true,
        "System.Diagnostics.Tracing.EventSource.IsSupported": true,
        "System.GC.Server": true,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": true,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "Microsoft.AspNetCore.Components.Endpoints.NavigationManager.DisableThrowNavigationException": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": false
      }
    }
  }
}/*json-end*/);export{po as default,mo as dotnet,go as exit};
