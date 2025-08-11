/*!
 * MIT License
 *
 * Copyright (c) 2023 SiYuan 思源笔记
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */(()=>{"use strict";var E={};E.d=(o,e)=>{for(var t in e)E.o(e,t)&&!E.o(o,t)&&Object.defineProperty(o,t,{enumerable:!0,get:e[t]})},E.o=(o,e)=>Object.prototype.hasOwnProperty.call(o,e),E.r=o=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(o,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(o,"__esModule",{value:!0})};var q={};E.r(q),E.d(q,{default:()=>Pe});const u=require("siyuan");var g=(o,e,t)=>new Promise((n,i)=>{var l=d=>{try{c(t.next(d))}catch(p){i(p)}},s=d=>{try{c(t.throw(d))}catch(p){i(p)}},c=d=>d.done?n(d.value):Promise.resolve(d.value).then(l,s);c((t=t.apply(o,e)).next())});function re(){return g(this,null,function*(){const o={},e="/api/system/getWorkspaces";try{return(yield(0,u.fetchSyncPost)(e,o)).data[0].path}catch{return null}})}function ce(o){return g(this,null,function*(){const e={stmt:`SELECT box FROM blocks WHERE id = '${o}' LIMIT 1`},t="/api/query/sql";try{return(yield(0,u.fetchSyncPost)(t,e)).data[0].box}catch(n){return console.error(n),null}})}function de(o){return g(this,null,function*(){const e="/api/notebook/lsNotebooks";try{const t=yield(0,u.fetchSyncPost)(e,{});if(t&&t.data&&Array.isArray(t.data.notebooks)){const n=t.data.notebooks.find(i=>i.id===o);return n?n.name:null}return console.error("Could not list notebooks or invalid response format."),null}catch(t){return console.error("Error fetching notebook list:",t),null}})}function ue(o){return g(this,null,function*(){const e={path:o},t="/api/file/getFile";try{return yield(0,u.fetchSyncPost)(t,e)}catch(n){return console.error("Error fetching file:",n),null}})}function De(o){return g(this,null,function*(){const e={path:o},t="/api/file/getFile";try{return yield new Promise((i,l)=>{fetchPost(t,e,s=>{typeof s=="string"?i(s):(console.warn(`Dynamic icon API returned non-string data. Type: ${typeof s}`,s),i(null))})})}catch(n){return console.error("Error fetching file:",n),null}})}function pe(o,e,t){return g(this,null,function*(){const n={notebook:o,path:e,markdown:t},i="/api/filetree/createDocWithMd";try{return(yield(0,u.fetchSyncPost)(i,n)).data}catch{return null}})}function Ee(o,e,t){return g(this,null,function*(){const n={notebook:o,path:e,title:t},i="/api/filetree/renameDoc";try{return yield fetchSyncPost(i,n)}catch{return null}})}function he(o,e){return g(this,null,function*(){const t={id:o,title:e},n="/api/filetree/renameDocByID";try{return yield(0,u.fetchSyncPost)(n,t)}catch{return null}})}function ye(o,e,t,n){return g(this,null,function*(){let i=null;if(n?i=[n]:i=yield H(t,e),!i||i.length==0)return null;const l={fromIDs:[o],toID:i[0]},s="/api/filetree/moveDocsByID";try{return yield(0,u.fetchSyncPost)(s,l)}catch{return null}})}function je(o){return g(this,null,function*(){const e={id:o},t="/api/filetree/getPathByID";try{return yield fetchSyncPost(t,e)}catch{return null}})}function me(o){return g(this,null,function*(){const e={id:o},t="/api/filetree/getHPathByID";try{return yield(0,u.fetchSyncPost)(t,e)}catch{return null}})}function H(o,e){return g(this,null,function*(){const t={path:e,notebook:o},n="/api/filetree/getIDsByHPath";try{return(yield(0,u.fetchSyncPost)(n,t)).data}catch{return null}})}function A(o){return g(this,null,function*(){const e={template:o},t="/api/template/renderSprig";try{return(yield(0,u.fetchSyncPost)(t,e)).data}catch{return null}})}function fe(o,e){return g(this,null,function*(){const t={id:o,path:e},n="/api/template/render";try{const i=yield(0,u.fetchSyncPost)(n,t);return i?i.code!==0?(console.error("Template rendering failed:",i.msg||"Unknown error"),null):i.data:(console.error("Empty response received"),null)}catch(i){return console.error("Error rendering template:",i,"with data:",t),null}})}function U(o,e,t,n,i,l){const s=new URLSearchParams;return s.append("color",o),s.append("lang",e),s.append("date",t),s.append("weekdayType",n),s.append("type",i),s.append("content",l),`/api/icon/getDynamicIcon?${s.toString()}`}function z(o){return g(this,null,function*(){try{const e=yield new Promise((t,n)=>{(0,u.fetchGet)(o,i=>{typeof i=="string"?t(i):(console.warn(`Dynamic icon API returned non-string data. Type: ${typeof i}`,i),t(null))})});return e||console.log("Dynamic icon fetch returned null (e.g., non-string response or timeout)."),e}catch(e){return console.error("Error fetching dynamic icon (Promise rejected):",e),null}})}function ve(o,e,t){return g(this,null,function*(){let n=e;t.length===0?e.length===1||e.length===2&&e.codePointAt(0)>65535?n=e.codePointAt(0).toString(16).toUpperCase():n=e.replace(/^0x/,"").toUpperCase().replace(/"/g,""):(n=t.substring(1),n=n.replace(/date=&/,`date=${new Date().toISOString().split("T")[0]}&`));const i={id:o,attrs:{icon:n}},l="/api/attr/setBlockAttrs";try{return yield(0,u.fetchSyncPost)(l,i)}catch{return null}})}function be(o,e){return g(this,null,function*(){if(e){const t={id:o,attrs:e},n="/api/attr/setBlockAttrs";try{return yield(0,u.fetchSyncPost)(n,t)}catch{return null}}})}function V(o){return g(this,null,function*(){const e={id:o},t="/api/block/getChildBlocks";try{return yield(0,u.fetchSyncPost)(t,e)}catch{return null}})}function ge(o,e,t,n){return g(this,null,function*(){const i={dataType:"dom",data:n,parentID:o,previousID:e,nextID:t},l="/api/block/insertBlock";try{return yield(0,u.fetchSyncPost)(l,i)}catch{return null}})}function W(o){return g(this,null,function*(){const e={id:o},t="/api/block/deleteBlock";try{return yield(0,u.fetchSyncPost)(t,e)}catch{return null}})}var G=(o,e,t)=>new Promise((n,i)=>{var l=d=>{try{c(t.next(d))}catch(p){i(p)}},s=d=>{try{c(t.throw(d))}catch(p){i(p)}},c=d=>d.done?n(d.value):Promise.resolve(d.value).then(l,s);c((t=t.apply(o,e)).next())});function _e(o){return G(this,null,function*(){try{const e=yield V(o);if(!e||!e.data||e.data.length===0)return!1;const n=e.data.filter(i=>i.markdown.includes("<%")&&i.markdown.includes("%>"));for(const i of n){const l=we(i.markdown);for(const s of l){const c=yield Se(s);c&&(yield be(o,c))}yield W(i.id)}return!0}catch(e){return console.error("Error processing templater functions:",e),!1}})}function we(o){return o.replace(/\{\{(.*?)\}\}/g,l=>l.replace(/ /g,"___SPACE___")).replace(/"(.*?)"/g,l=>l.replace(/ /g,"___SPACE___")).replace(/<%|%>/g,"").split(" ").map(l=>l.replace(/___SPACE___/g," "))}function Se(o){return G(this,null,function*(){try{if(o.startsWith("custom-")){const e={},[t,n]=o.split("=");if(t&&n){const i=yield A(t),l=yield A(n);e[i]=l.replace(/"/g,"")}return e}else return null}catch(e){return console.error("Error processing custom attributes:",e),null}})}var j=(o,e,t)=>new Promise((n,i)=>{var l=d=>{try{c(t.next(d))}catch(p){i(p)}},s=d=>{try{c(t.throw(d))}catch(p){i(p)}},c=d=>d.done?n(d.value):Promise.resolve(d.value).then(l,s);c((t=t.apply(o,e)).next())});const T="\u{1F4C4}";function xe(o){return j(this,null,function*(){const e=yield me(o);if(e&&e.data){const t=e.data;return t.substring(0,t.lastIndexOf("/"))}else return null})}class ke{constructor(e,t){this.rules=[],this.dataPath="",this.i18n=t,this.dataPath=`/data/storage/plugins/${e}/rules.json`,this.loadRules()}loadRules(){return j(this,null,function*(){try{const e=yield ue(this.dataPath);if(e)try{Array.isArray(e)?this.rules=e:(console.warn("Rules file does not contain an array, initializing empty rules"),this.rules=[])}catch(t){console.error("Failed to parse template rules:",t),this.rules=[]}else console.info("Template rules file not found. Creating a new one."),this.rules=[],yield this.saveRules()}catch(e){console.error("Failed to load template rules:",e),this.rules=[];try{yield this.saveRules()}catch(t){console.error("Failed to create initial rules file:",t)}}})}setRules(e){this.rules=e}saveRules(){return j(this,null,function*(){try{const e=JSON.stringify(this.rules,null,2),t=new Blob([e],{type:"application/json"}),n=new FormData;n.append("path",this.dataPath),n.append("file",t,"rules.json");const l=yield(yield fetch("/api/file/putFile",{method:"POST",body:n})).json();(!l||l.code!==0)&&console.error("Failed to save template rules:",l)}catch(e){console.error("Failed to save template rules:",e)}})}addRule(e){return j(this,null,function*(){this.rules.push(e),yield this.saveRules()})}removeRule(e){return j(this,null,function*(){e>=0&&e<this.rules.length&&(this.rules.splice(e,1),yield this.saveRules())})}updateRule(e,t){return j(this,null,function*(){e>=0&&e<this.rules.length&&(this.rules[e]=t,yield this.saveRules())})}getRules(){return[...this.rules]}findTemplateForPath(e){for(const t of this.rules)try{if(new RegExp(t.pathPattern).test(e))return t.icon||(t.icon=T),t}catch(n){console.error(`Invalid regex pattern in rule: ${t.pathPattern}`,n)}return null}promptForDocumentName(){return new Promise(e=>{const t=new u.Dialog({title:this.i18n.newDocument,content:`<div class="b3-dialog__content">
            <input class="b3-text-field fn__block" placeholder="${this.i18n.enterDocName}" id="templater-doc-name">
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--cancel" style="margin-right: 8px;">${this.i18n.cancel}</button>
                <button class="b3-button b3-button--saveDoc">${this.i18n.confirm}</button>
            </div>
            </div>`,width:"400px",height:"180px"}),n=t.element.querySelector(".b3-button--saveDoc"),i=t.element.querySelector(".b3-button--cancel");n.addEventListener("click",()=>{const s=document.getElementById("templater-doc-name");e(s.value.trim()),t.destroy()}),i.addEventListener("click",()=>{e(null),t.destroy()});const l=t.element.querySelector("#templater-doc-name");l&&l.focus()})}applyTemplate(e,t,n,i,l){return j(this,null,function*(){try{let s,c;if(!n||n.length==0){if(s=yield this.promptForDocumentName(),c="",!s)return!1}else{const m=yield A(n);if(!m)return!1;if(m.includes("/")){const _=m.split("/");s=_[_.length-1],c=_.slice(0,-1).join("/")}else s=m,c=""}if(!(yield he(e,s)))return console.error("Failed to rename document:",e),!1;const p=yield V(e);if(!p||!p.data)return console.error("Failed to get blocks:",p),!1;const k=(yield re())+"/"+t,h=yield fe(e,k);if(!h||!h.content)return console.error("Failed to render template:",h),!1;const v=yield ge("",p.data[0].id,"",h.content);if(!v||v.code!==0)return console.error("Failed to insert block: ",v),!1;const b=yield W(p.data[0].id);if(!b||b.code!==0)return console.error("Failed to delete block: ",b),!1;yield new Promise(m=>setTimeout(m,200));const r=yield ce(e);if(c.length>0){const m=yield H(r,c);let _=null;(!m||m.length===0)&&(_=yield pe(r,c,""));const w=yield ye(e,c,r,_);(!w||w.code!==0)&&console.error("Failed to move document to destination path:",w)}if(i&&i.length>0){const m=yield ve(e,i,l);(!m||m.code!==0)&&console.error("Failed to set document icon:",m)}return yield _e(e),!0}catch(s){return console.error("Failed to apply template:",s),!1}})}}var C=(o,e,t)=>new Promise((n,i)=>{var l=d=>{try{c(t.next(d))}catch(p){i(p)}},s=d=>{try{c(t.throw(d))}catch(p){i(p)}},c=d=>d.done?n(d.value):Promise.resolve(d.value).then(l,s);c((t=t.apply(o,e)).next())});class Pe extends u.Plugin{constructor(){super(...arguments),this.processedDocuments=new Set,this.iconSVG=[],this.iconUrl=[]}onload(){return C(this,null,function*(){this.templater=new ke(this.name,this.i18n),this.pluginPath=`/data/plugins/${this.name}`,this.addIcons(`<symbol id="iconTemplater" viewBox="0 0 256.000000 256.000000">
<g transform="translate(0.000000,256.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
<path d="M800 2557 c0 -1 22 -69 49 -150 l50 -147 -26 -75 -25 -75 -134 0
-135 0 -200 -151 c-110 -83 -199 -153 -196 -155 2 -2 91 -69 197 -149 l193
-145 138 0 137 0 26 -78 26 -77 -50 -150 c-27 -82 -50 -151 -50 -152 0 -2 56
-3 125 -3 l125 0 0 -236 c0 -221 -1 -236 -17 -229 -35 15 -124 17 -169 5 -48
-14 -129 -79 -153 -123 -13 -24 -16 -25 -85 -20 -64 5 -76 2 -126 -24 -34 -18
-66 -45 -85 -72 -26 -37 -30 -53 -34 -122 l-3 -79 -74 0 -74 0 0 -75 0 -75
1050 0 1050 0 0 75 0 75 -225 0 -225 0 0 123 c0 107 -3 128 -24 172 -29 63
-101 128 -161 145 -44 12 -133 10 -167 -5 -17 -7 -18 8 -18 229 l0 236 233 0
234 0 194 146 c107 80 198 149 203 154 4 4 -81 75 -190 157 l-198 148 -139 5
-140 5 -24 70 -23 69 26 78 26 78 137 0 138 0 194 146 c107 80 195 148 196
152 1 4 -87 73 -196 155 l-198 147 -591 0 c-326 0 -592 -1 -592 -3z m1231
-219 c54 -40 98 -75 98 -78 0 -3 -44 -38 -98 -77 l-98 -73 -462 0 c-253 0
-461 1 -461 3 0 2 11 36 24 75 l25 72 -25 72 c-13 39 -24 73 -24 75 0 2 208 3
461 3 l462 0 98 -72z m-481 -381 c0 -2 -11 -36 -24 -75 l-25 -72 25 -72 c13
-39 24 -73 24 -75 0 -2 -208 -3 -463 -3 l-464 0 -92 69 c-51 38 -93 73 -93 77
-1 5 41 41 93 81 l94 72 463 0 c254 1 462 0 462 -2z m471 -518 c52 -38 98 -74
102 -78 4 -4 -38 -42 -94 -85 l-103 -76 -458 0 c-252 0 -458 4 -458 8 0 5 11
40 23 78 l24 69 -24 69 c-12 39 -23 74 -23 78 0 4 206 8 458 8 l459 0 94 -71z
m-663 -836 l-3 -448 -75 0 -75 0 -3 448 -2 447 80 0 80 0 -2 -447z m-342 -187
l34 -34 0 -116 0 -116 -110 0 -110 0 0 116 0 116 34 34 c28 28 42 34 76 34 34
0 48 -6 76 -34z m680 0 l34 -34 0 -116 0 -116 -110 0 -110 0 0 116 0 116 34
34 c28 28 42 34 76 34 34 0 48 -6 76 -34z m-1046 -134 c18 -14 24 -32 28 -75
l4 -57 -76 0 -76 0 0 52 c0 39 5 57 22 75 26 28 67 30 98 5z"/>
</g></symbol>`),this.addTopBar({icon:"iconTemplater",title:this.i18n.settings||"Settings",position:"right",callback:()=>{this.openSettings()}}),this.eventBus.on("switch-protyle",this.handleDocumentLoaded.bind(this)),yield this.templater.loadRules(),this.initSettings(),console.log("Templater plugin loaded")})}onLayoutReady(){return C(this,null,function*(){})}onunload(){console.log("Templater plugin unloaded")}handleDocumentLoaded(e){return C(this,null,function*(){var t;const n=e.detail;if(!n||!n.protyle||!n.protyle.path)return;const i=(t=n.protyle.block)==null?void 0:t.rootID;if(!i)return;const l=n.protyle.notebookId;if(!l||this.processedDocuments.has(i))return;if(n.isNew||n.protyle&&n.protyle.options&&n.protyle.options.action&&Array.isArray(n.protyle.options.action)&&n.protyle.options.action.includes("cb-get-opennew")){const c=n.protyle.path,d=yield xe(i),p=yield de(l);if(!p){console.error("Could not determine notebook name for new document.");return}const k=`${p}${d}`,h=this.templater.findTemplateForPath(k);h&&(this.processedDocuments.add(i),(yield this.templater.applyTemplate(i,h.templateId,h.destinationPath,h.icon,h.iconUrl))?(0,u.showMessage)(this.i18n.templateApplied+`${c}`,3e3,"info"):(0,u.showMessage)(this.i18n.templateAppliedFailed+`${c}`,7e3,"error"))}})}initSettings(){this.setting=new u.Setting({confirmCallback:()=>{}});const e=document.createElement("button");e.className="b3-button b3-button--add",e.textContent=this.i18n.ruleManagementButton,e.addEventListener("click",()=>{this.openRulesDialog()});const t=document.createElement("div");t.className="templater-rules-table",t.style.marginTop="10px",t.style.width="100%",this.updateRulesTable(t),this.setting.addItem({title:this.i18n.templateRules,description:this.i18n.ruleManagmentDescription,actionElement:e}),this.setting.addItem({title:"",description:"",actionElement:t})}updateRulesTable(e){const t=this.templater.getRules();if(e.innerHTML="",t.length===0){e.innerHTML=`<div class='b3-label'>${this.i18n.noTemplate}</div>`;return}const n=document.createElement("table");n.className="b3-table",n.style.width="100%";const i=document.createElement("thead");i.innerHTML=`
        <tr>
            <th>${this.i18n.description}</th>
            <th>${this.i18n.pathPattern}</th>
            <th>${this.i18n.template}</th>
            <th>${this.i18n.destinationPath||"Destination Path"}</th>
            <th>${this.i18n.icon||"Icon"}</th>
        </tr>
        `,n.appendChild(i);const l=document.createElement("tbody");t.forEach(s=>{const c=document.createElement("tr");c.innerHTML=`
            <td>${s.description||""}</td>
            <td>${s.pathPattern}</td>
            <td>${s.templateId}</td>
            <td>${s.destinationPath||""}</td>
            <td>${s.icon||""}</td>
            `,l.appendChild(c)}),n.appendChild(l),e.appendChild(n)}openSettings(){this.setting.open(this.i18n.settings)}openRulesDialog(){const e=this.templater.getRules();this.iconSVG=e.map(h=>h.icon||T),this.iconUrl=e.map(h=>h.iconUrl||"");let t="";e.forEach((h,v)=>{const b=(h.destinationPath||"").replace(/"/g,"&quot;"),r=this.escapeHtml(this.iconSVG[v]);t+=`
            <div class="template-rule" data-index="${v}">
                <!-- Path Pattern and Template -->
                <div class="fn__flex">
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.pathPattern}</div>
                        <input class="b3-text-field fn__block path-pattern" value="${h.pathPattern}">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.template}</div>
                        <input class="b3-text-field fn__block template-id" value="${h.templateId}">
                    </div>
                </div>
                <!-- Description, Destination Path and Icon -->
                <div class="fn__flex">
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.description}</div>
                        <input class="b3-text-field fn__block description" value="${h.description||""}">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.destinationPath}</div>
                        <input class="b3-text-field fn__block destination-path" value="${b}">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-0">
                        <div class="b3-label">${this.i18n.icon||"Icon"}</div>
                        <div class="fn__flex">
                            <button class="b3-button b3-button--outline emoji-picker-btn" data-icon="${r}">
                                {/* Button content will be set by styleIconContainerButton */}
                            </button>
                        </div>
                    </div>
                </div>
                <!-- Remove Button -->
                <div class="fn__flex" style="margin-top: 8px;">
                    <div class="fn__flex-1"></div>
                    <button class="b3-button b3-button--remove remove-rule">
                        ${this.i18n.remove}
                    </button>
                </div>
                <div class="fn__hr"></div>
            </div>`});const n=new u.Dialog({title:this.i18n.templateRules,content:`
            <div class="b3-dialog__content">
                <div class="template-rules-container" style="max-height: 60vh; overflow-y: auto; padding-right: 5px;">
                    ${t}
                </div>
            </div>
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--add">${this.i18n.add}</button>
                <div class="fn__space"></div>
                <button class="b3-button b3-button--cancel">${this.i18n.cancel}</button>
                <div class="fn__space"></div>
                <button class="b3-button b3-button--saveDialog">${this.i18n.save}</button>
            </div>`,width:"800px"}),i=n.element,l=i.querySelector(".template-rules-container"),s=()=>{l.querySelectorAll(".template-rule").forEach((v,b)=>{v.dataset.index=b.toString()})},c=h=>{h.addEventListener("click",v=>{const b=v.target.closest(".template-rule"),r=parseInt(b.dataset.index,10);b.remove(),!isNaN(r)&&r<this.iconSVG.length&&(this.iconSVG.splice(r,1),this.iconUrl.splice(r,1)),s()})};i.querySelectorAll(".template-rule").forEach(h=>{const v=h.querySelector(".emoji-picker-btn"),b=h.dataset.index;if(v&&b!==void 0){const r=parseInt(b,10);if(r<this.iconSVG.length){const _=this.iconSVG[r];this.styleIconContainerButton(v,_)}v.addEventListener("click",_=>{this.showEmojiPicker(v)});const m=h.querySelector(".remove-rule");m&&c(m)}}),n.element.querySelector(".b3-button--add").addEventListener("click",()=>{const v=l.querySelectorAll(".template-rule").length;this.iconSVG.push(T),this.iconUrl.push("");const b=`
            <div class="template-rule" data-index="${v}">
                <!-- Path Pattern and Template -->
                <div class="fn__flex">
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.pathPattern}</div>
                        <input class="b3-text-field fn__block path-pattern" value="">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.template}</div>
                        <input class="b3-text-field fn__block template-id" value="">
                    </div>
                </div>
                <!-- Description, Destination Path and Icon -->
                <div class="fn__flex">
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.description}</div>
                        <input class="b3-text-field fn__block description" value="">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-1">
                        <div class="b3-label">${this.i18n.destinationPath}</div>
                        <input class="b3-text-field fn__block destination-path" value="">
                    </div>
                    <div class="fn__space"></div>
                    <div class="fn__flex-0">
                        <div class="b3-label">${this.i18n.icon||"Icon"}</div>
                        <div class="fn__flex">
                            <button class="b3-button b3-button--outline emoji-picker-btn" data-icon="${this.escapeHtml(T)}">
                                {/* Button content will be set by styleIconContainerButton */}
                            </button>
                        </div>
                    </div>
                </div>
                <!-- Remove Button -->
                <div class="fn__flex" style="margin-top: 8px;">
                    <div class="fn__flex-1"></div>
                    <button class="b3-button b3-button--remove remove-rule">
                        ${this.i18n.remove}
                    </button>
                </div>
                <div class="fn__hr"></div>
            </div>`;l.insertAdjacentHTML("beforeend",b);const r=l.querySelector(`.template-rule[data-index="${v}"]`);if(r){const m=r.querySelector(".emoji-picker-btn");m&&(this.styleIconContainerButton(m,T),m.addEventListener("click",w=>{this.showEmojiPicker(w.target)}));const _=r.querySelector(".remove-rule");_&&c(_)}}),n.element.querySelector(".b3-button--saveDialog").addEventListener("click",()=>C(this,null,function*(){const h=l.querySelectorAll(".template-rule"),v=[];h.forEach(r=>{const m=r,_=parseInt(m.dataset.index,10),w=m.querySelector(".path-pattern").value,L=m.querySelector(".template-id").value,R=m.querySelector(".description").value,P=m.querySelector(".destination-path").value;w&&L&&!isNaN(_)&&_<this.iconSVG.length&&v.push({pathPattern:w,templateId:L,description:R||void 0,destinationPath:P||void 0,icon:this.iconSVG[_],iconUrl:this.iconUrl[_]})}),this.templater.setRules(v),yield this.templater.saveRules();const b=document.querySelector(".templater-rules-table");b&&this.updateRulesTable(b),(0,u.showMessage)(this.i18n.templateRulesSaved,3e3,"info"),n.destroy()})),n.element.querySelector(".b3-button--cancel").addEventListener("click",()=>{n.destroy()})}styleIconContainerButton(e,t){if(e.style.width="32px",e.style.height="32px",e.style.overflow="hidden",e.style.display="flex",e.style.alignItems="center",e.style.justifyContent="center",e.style.flexShrink="0",t&&t.trim().startsWith("<svg")){e.innerHTML=t,e.style.padding="0",e.style.lineHeight="1";const n=e.querySelector("svg");n&&(n.style.width="100%",n.style.height="100%",n.removeAttribute("width"),n.removeAttribute("height"),n.hasAttribute("preserveAspectRatio")||n.setAttribute("preserveAspectRatio","xMidYMid meet"))}else e.textContent=t,e.style.padding="0 8px",e.style.lineHeight="32px"}escapeHtml(e){return e==null?"":e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}showEmojiPicker(e){var t,n;const i=e.closest(".template-rule");if(!i)return;const l=parseInt(i.dataset.index,10);if(isNaN(l)||l>=this.iconSVG.length){console.error("Invalid ruleIndex in showEmojiPicker:",l);return}const s=window.siyuan&&window.siyuan.emojis;if(!s||!Array.isArray(s)||s.length===0){console.error("Siyuan emoji data not found, empty, or not an array."),(0,u.showMessage)(this.i18n.emojiLoadError||"Could not load Siyuan emojis.",3e3,"error");const a=new u.Dialog({title:this.i18n.selectIcon||"Select Icon",content:`<div class="b3-dialog__content"><p>${this.i18n.emojiLoadError||"Could not load Siyuan emojis."}</p></div>
                <div class="b3-dialog__action"><button class="b3-button b3-button--cancel">${this.i18n.cancel}</button></div>`,width:"360px"}),y=a.element.querySelector(".b3-button--cancel");y&&y.addEventListener("click",()=>a.destroy());return}const c=a=>{const y=window.siyuan&&window.siyuan.config&&window.siyuan.config.lang;return y==="ja_JP"&&a.title_ja_jp?a.title_ja_jp:y==="zh_CN"&&a.title_zh_cn?a.title_zh_cn:a.title||a.id},d=a=>{if(!a||typeof a!="string")return"?";try{return a.split("-").map(y=>String.fromCodePoint(parseInt(y,16))).join("")}catch(y){return console.error(`Error converting unicode ${a} to char:`,y),"?"}};let p=`
            <input type="text" class="b3-text-field fn__block emoji-filter-input" placeholder="${this.i18n.filterEmoji||"Filter emojis..."}" style="margin-bottom: 8px;">
            <div class="emoji-picker-list" style="max-height: 300px; overflow-y: auto;">
        `;s.forEach(a=>{p+=`
                <div class="emoji-category" data-category-id="${a.id}">
                    <div class="b3-label" style="margin-top: 10px; margin-bottom: 5px; font-weight: bold;">${c(a)}</div>
                    <div class="emoji-category-items" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(36px, 1fr)); gap: 8px;">
            `,a.items&&Array.isArray(a.items)&&a.items.forEach(y=>{const I=d(y.unicode),S=y.description||"",f=y.keywords||"",x=y.description_ja_jp||"",$=y.description_zh_cn||"";p+=`
                        <button class="b3-button emoji-btn"
                                style="min-width: 36px; height: 36px; padding: 0; font-size: 20px; background-color: var(--b3-theme-surface); color: var(--b3-theme-on-surface);"
                                data-emoji="${I}"
                                data-description="${S.toLowerCase()}"
                                data-keywords="${f.toLowerCase()}"
                                data-description-ja-jp="${x.toLowerCase()}"
                                data-description-zh-cn="${$.toLowerCase()}"
                                title="${S}">
                            ${I}
                        </button>
                    `}),p+="</div></div>"}),p+="</div>";const k={color:"#f3a92f",lang:((n=(t=window.siyuan)==null?void 0:t.config)==null?void 0:n.lang)||"en_US",weekdayType:"2",type:"1",content:"SiYuan"},h=`
        <div class="b3-form__item">
            <label class="b3-label">${this.i18n.dynamicIconColor||"Color"}:</label>
            <input type="color" id="dynamic-icon-color" class="b3-text-field" value="${k.color}">
        </div>
        <div class="b3-form__item">
            <label class="b3-label">${this.i18n.dynamicIconLang||"Language"}:</label>
            <select id="dynamic-icon-lang" class="b3-select">
                <option value="en_US" ${k.lang==="en_US"?"selected":""}>English</option>
                <option value="zh_CN" ${k.lang==="zh_CN"?"selected":""}>\u7B80\u4F53\u4E2D\u6587</option>
                <option value="ja_JP" ${k.lang==="ja_JP"?"selected":""}>\u65E5\u672C\u8A9E</option>
                <option value="de_DE" ${k.lang==="de_DE"?"selected":""}>Deutsch</option>
            </select>
        </div>
        <div class="b3-form__item">
            <label class="b3-label">${this.i18n.dynamicIconDate||"Date"}:</label>
            <input type="date" id="dynamic-icon-date" class="b3-text-field" value="">
        </div>
        <div class="b3-form__item">
            <label class="b3-label">${this.i18n.dynamicIconWeekdayType||"Weekday Start"}:</label>
            <select id="dynamic-icon-weekdayType" class="b3-select">
                <option value="1">${this.i18n.weekdaySunday||"Sunday"}</option>
                <option value="2" selected>${this.i18n.weekdayMonday||"Monday"}</option>
            </select>
        </div>
        <div class="b3-form__item">
            <label class="b3-label">${this.i18n.dynamicIconType||"Icon Type"}:</label>
            <select id="dynamic-icon-type" class="b3-select">
                <option value="1" selected>${this.i18n.typeFullDate||"Full Date"}</option>
                <option value="2">${this.i18n.typeDate||"Date"}</option>
                <option value="3">${this.i18n.typeMonth||"Month"}</option>
                <option value="4">${this.i18n.typeYear||"Year"}</option>
                <option value="5">${this.i18n.typeWeek||"Week"}</option>
                <option value="6">${this.i18n.typeWeekday||"Weekday"}</option>
                <option value="7">${this.i18n.typeDayCount||"Day Count"}</option>
                <option value="8">${this.i18n.typeCustomText||"Custom Text"}</option>
            </select>
        </div>
        <div class="b3-form__item" id="dynamic-icon-content-wrapper" style="${k.type!=="8"?"display: none;":""}">
            <label class="b3-label">${this.i18n.dynamicIconContent||"Content"}:</label>
            <input type="text" id="dynamic-icon-content" class="b3-text-field" value="${k.content}">
        </div>
        <div class="fn__flex">
            <div id="dynamic-icon-preview" style="width: 96px; height: 96px;">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
                <text x="10" y="20" font-family="Arial" font-size="12" fill="black">Icon</text>
                </svg>
            </div>
            <div class="fn__flex-1" style="margin-left: 4px;">
                <div class="b3-label">${this.i18n.dynamicIconUrl||"Icon URL"}:</div>
                <code id="dynamic-icon-url" style="display: block; font-size: 11px; max-height: 80px; overflow-y: auto; word-break: break-all; white-space: pre-wrap;"></code>
            </div>
        </div>`,v=`
        <div class="b3-dialog__content">
        <div class="templater-tabs" style="margin-bottom: 16px; border-bottom: 1px solid var(--b3-border-color); display: flex;">
            <div class="templater-tab templater-tab--active" data-tab-id="emojis" style="padding: 8px 16px; cursor: pointer; position: relative; font-weight: 500;">
            ${this.i18n.emojis||"Emojis"}
            <div class="templater-tab-indicator" style="position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background-color: var(--b3-theme-primary);"></div>
            </div>
            <div class="templater-tab" data-tab-id="dynamic" style="padding: 8px 16px; cursor: pointer; position: relative; font-weight: 500;">
            ${this.i18n.dynamicIcons||"Dynamic Icons"}
            <div class="templater-tab-indicator" style="position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background-color: var(--b3-theme-primary); display: none;"></div>
            </div>
        </div>
        <div id="tab-content-emojis" class="tab-content templater-tab-content--active">
            ${p}
        </div>
        <div id="tab-content-dynamic" class="tab-content" style="display: none; max-height: 400px; overflow-y: auto; padding-right: 5px;">
            ${h}
        </div>
        </div>
        <div class="b3-dialog__action">
        <button class="b3-button b3-button--cancel">${this.i18n.cancel}</button>
        <div class="fn__space"></div>
        <button class="b3-button b3-button--save" id="apply-dynamic-icon">${this.i18n.apply||"Apply"}</button>
        </div>
        `,b=new u.Dialog({title:this.i18n.selectIcon||"Select Icon",content:v,width:"420px"}),r=b.element,m=r.querySelectorAll(".templater-tab"),_=r.querySelectorAll(".tab-content");m.forEach(a=>{a.addEventListener("click",()=>{m.forEach(S=>{S.classList.remove("templater-tab--active");const f=S.querySelector(".templater-tab-indicator");f&&(f.style.display="none")}),a.classList.add("templater-tab--active");const y=a.querySelector(".templater-tab-indicator");y&&(y.style.display="block");const I=a.getAttribute("data-tab-id");_.forEach(S=>{const f=S;f.id===`tab-content-${I}`?(f.style.display="",f.classList.add("templater-tab-content--active")):(f.style.display="none",f.classList.remove("templater-tab-content--active"))})})});const w=r.querySelector(".emoji-filter-input"),L=r.querySelectorAll(".emoji-category");w&&(w.style.borderRadius="4px",w.style.padding="8px 12px",w.style.backgroundColor="var(--b3-theme-background-light, #f5f5f5)",w.style.border="1px solid var(--b3-border-color)",w.style.marginBottom="12px",w.placeholder=this.i18n.filterEmoji||"Filter emojis...",w.addEventListener("input",()=>{const a=w.value.toLowerCase().trim();L.forEach(y=>{const I=y.querySelectorAll(".emoji-btn");let S=!1;I.forEach(f=>{const x=f,$=x.dataset.description||"",N=x.dataset.keywords||"",B=x.dataset.descriptionJaJp||"",D=x.dataset.descriptionZhCn||"",ae=a===""||$.includes(a)||N.includes(a)||B.includes(a)||D.includes(a);x.style.display=ae?"":"none",ae&&(S=!0)}),y.style.display=S?"":"none"})}));const R=r.querySelectorAll(".emoji-btn");let P=null;R.forEach(a=>{a.addEventListener("click",()=>{if(R.forEach(y=>y.classList.remove("emoji-btn--selected")),a.classList.add("emoji-btn--selected"),P=a.getAttribute("data-emoji"),P){const y=e.cloneNode(!0);this.styleIconContainerButton(y,P);const S=(r.querySelector("#emoji-preview-area")||(()=>{const f=document.createElement("div");f.id="emoji-preview-area",f.style.textAlign="center",f.style.marginTop="10px",f.innerHTML=`<div class="b3-label">${this.i18n.preview||"Preview"}</div>`;const x=document.createElement("div");x.style.display="inline-block",x.style.margin="10px auto",f.appendChild(x);const $=r.querySelector("#tab-content-emojis");return $&&$.appendChild(f),f})()).querySelector("div");if(S){S.innerHTML="";const f=y.cloneNode(!0);f.style.width="48px",f.style.height="48px",S.appendChild(f)}}})});const O=r.querySelector("#dynamic-icon-color"),J=r.querySelector("#dynamic-icon-lang"),Y=r.querySelector("#dynamic-icon-date"),Z=r.querySelector("#dynamic-icon-weekdayType"),Q=r.querySelector("#dynamic-icon-type"),K=r.querySelector("#dynamic-icon-content"),X=r.querySelector("#dynamic-icon-content-wrapper"),ee=r.querySelector("#apply-dynamic-icon"),Ie=r.querySelector("#dynamic-icon-preview"),$e=r.querySelector("#dynamic-icon-url");let te,ne,ie,oe,le,F;const M=()=>C(this,null,function*(){te=O.value||"",ne=J.value||"",F=Q.value||"",ie=Y.value||"",oe=Z.value||"",le=K.value||"",X&&(X.style.display=F==="8"?"":"none");const a=U(te,ne,ie,oe,F,le);if(a){$e.textContent=a;const y=yield z(a);y&&(Ie.innerHTML=y)}});[O,J,Y,Z,Q,K].forEach(a=>{a&&a.addEventListener("input",M),a&&a.tagName==="SELECT"&&a.addEventListener("change",M)}),M(),ee&&ee.addEventListener("click",()=>C(this,null,function*(){var a;if(((a=r.querySelector(".templater-tab[data-tab-id='emojis']"))==null?void 0:a.classList.contains("templater-tab--active"))&&P)this.iconSVG[l]=P,this.iconUrl[l]="",e.setAttribute("data-icon",P),this.styleIconContainerButton(e,P),(0,u.showMessage)(this.i18n.iconUpdated||"Icon updated successfully",3e3,"info"),b.destroy();else{const I=r.querySelector("#dynamic-icon-color").value,S=r.querySelector("#dynamic-icon-lang").value,f=r.querySelector("#dynamic-icon-date").value,x=r.querySelector("#dynamic-icon-weekdayType").value,$=r.querySelector("#dynamic-icon-type").value,N=r.querySelector("#dynamic-icon-content").value,B=U(I,S,f,x,$,N);if(B)try{const D=yield z(B);D?(this.iconSVG[l]=D,this.iconUrl[l]=B,e.setAttribute("data-icon",this.escapeHtml(D)),this.styleIconContainerButton(e,D),(0,u.showMessage)(this.i18n.iconUpdated||"Icon updated successfully",3e3,"info"),b.destroy()):(0,u.showMessage)(this.i18n.dynamicIconLoadFailed||"Failed to load dynamic icon.",3e3,"error")}catch(D){console.error("Error loading dynamic icon:",D),(0,u.showMessage)(this.i18n.dynamicIconLoadFailed||"Failed to load dynamic icon.",3e3,"error")}}}));const se=r.querySelector(".b3-button--cancel");se&&se.addEventListener("click",()=>{b.destroy()})}}module.exports=q})();
