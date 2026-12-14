       /* =========================
           PAGE SWITCHING
        ========================= */

function showPage(pageID) {

    // Hide every page
    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
    });

    // Show selected page
    document.getElementById(pageID).classList.add("active");

    // Update selected navigation button
    document.querySelectorAll(".nav-button").forEach(function(button) {
        button.classList.remove("active");
    });

    const selectedButton = document.querySelector(
        `.nav-button[onclick="showPage('${pageID}')"]`
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    // Show navigation when clicked
    showNavigation();
}
        
        /* =========================================================
   GAME CONFIGURATION
   =========================================================

   To add a game, simply copy one of the objects below.

   label = Name shown on the button
   image = Image shown on the button
   code  = The ENTIRE game

   You can put basically a complete HTML document inside
   the code property.
   ========================================================= */

const GameDataConfig = [

    { 
        label: "Deltarune", 
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4da3JoriMZKyba5rVv7xUhCC2Fq5wVKy6I39j3fEmDSeVAV-r:https://deltarune.com/assets/images/key-art.gif&s", 
        // Your custom script integrated safely below:
        code: `<script>
    launch();

    function launch() {
      try {
        fetch("https://cdn.jsdelivr.net/gh/regedit-sys/web-port@main/deltarune/free.html?t="+Date.now())
          .then(response => response.text())
          .then(html => {
                document.documentElement.innerHTML = html;

                document.documentElement.querySelectorAll('script').forEach(oldScript => {
                    const newScript = document.createElement('script');
                    if (oldScript.src) {
                        newScript.src = oldScript.src;
                    } else {
                        newScript.textContent = oldScript.textContent;
                    }
                    document.body.appendChild(newScript);
                });
          });
      } catch (error) {
        console.error('error:', error);
      }
    }
  <\/script>` 
    },
        { 
        label: "Drive Mad", 
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMmKPdW-hb6thJhmtkdoB-BKeSVb66QftwNyg-haiE1Ka1ppJz:https://drivemadgame.cc/generate.php%3Fpath%3D/uploads/games/main/img_68c3e328e0294.jpg%26width%3D375%26height%3D375&s", 
        code: `<!DOCTYPE html>
<html lang="en-us">

<head>
  <base href="https://cdn.jsdelivr.net/gh/genizy/dmad-poki@49b5ab6b987f5f3be58f9dae59c92e8fc1aab9b0/">
  <script>
  window.assgdd = {
    "ancestorOrigins": {
        "0": "https://games.poki.com",
        "1": "https://poki.com"
    },
    "href": "https://poki-gdn.com",
    "origin": "https://f9564e4e-ef25-4e4b-ba67-cb11a1576bbd.poki-gdn.com",
    "protocol": "https:",
    "host": "f9564e4e-ef25-4e4b-ba67-cb11a1576bbd.poki-gdn.com",
    "hostname": "f9564e4e-ef25-4e4b-ba67-cb11a1576bbd.poki-gdn.com",
    "port": "",
    "pathname": "/cc1bc57a-e355-4696-97c2-097bf6188606/index.html",
    "search": "?country=US&url_referrer=https%3A%2F%2Fpoki.com%2F&site_id=3&iso_lang=en&poki_url=https%3A%2F%2Fpoki.com%2Fen%2Fg%2Fdrive-mad&hoist=yes&nonPersonalized=n&cloudsavegames=n&familyFriendly=n&categories=78%2C93%2C96%2C103%2C377%2C390%2C400%2C893%2C929%2C1126%2C1139%2C1140%2C1141%2C1143%2C1147%2C1163%2C1185%2C1190%2C1193%2C1197&special_condition=landing&game_id=f9564e4e-ef25-4e4b-ba67-cb11a1576bbd&game_version_id=cc1bc57a-e355-4696-97c2-097bf6188606&inspector=0",
    "hash": ""
}
  <\/script>
  <meta charset="utf-8">
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">

  <title>Drive Mad</title>
  <meta name="description" content="">
  <meta name="google" content="notranslate">

  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <link rel="stylesheet" href="webapp/fancade.css">
  <link rel="icon" href="webapp/favicon.ico">

  <!-- POKI SDK -->
  <script src="poki-sdk.js" ><\/script>
</head>

<body id="body">

  <!-- Modal dialog div -->
  <div id="modal_parent">
    <div id="modal_content">
      <span id="modal_close_button">&times;</span>
      <div id="store_link_modal_content" class="modal_inner"></div>
      <div id="share_file_modal_content" class="modal_inner"></div>
    </div>
  </div>

  <div id="canvas_border" class="emscripten_border">
    <div id="play_content" class="middle center">
      <div class="edge">
        <div class="box">
          <div class="black">
            <img src="webapp/cover.jpg" class="cover">
            <p class="title">Drive Mad</p>
            <p class="author">Fancade</p>
          </div>
        </div>
      </div>
      <div id="progress_or_play">
        <progress id="progress" class="loading" value="0" max="100"></progress>
      </div>
      <p class="description"></p>
    </div>
    <canvas class="emscripten" id="canvas" tabindex=-1>
    </canvas>
    <div id="gradient"></div>
    <div id="webview_content"></div>
  </div>

  <!-- Manual JS, Called from WASM -->
  <script type="text/javascript" src="webapp/source_min.js"><\/script>

  <!-- Auto generated JS -->
  <script type="text/javascript" src="webapp/index.js"><\/script>
</body>

</html>`
},

    { 
        label: "Subway Surfers", 
        imgUrl: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/231cb237ab22763a61c2ca0eac6a3760/subway-surfers-logo.png", 
        // Your newly requested Subway Surfers runtime code embedded below:
        code: `<base href="https://cdn.jsdelivr.net/gh/bubbls/subwaysurfersmerge/">
<html>
<head>
    <meta charset="utf-8" />
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" /> 
    <title>Subway Surfers</title>  
    <link rel="icon" href="img/FirstAvatar.png">  
    <script src="4399.js"><\/script>
    <script>
        window.config = {
            loader: "unity",
            debug: false,
            maxRatio: 16 / 9,
            minRatio: 9 / 16,
            title: "Subway Surfers: Beijing",
            unityVersion: "2019.2.0f1",
            unityWebglBuildUrl: "Beijing_2.json",
            fileSize: 36,
            cachedDecompressedFileSizes: {
                'Beijing_2.asm.code.unityweb': 9059136,
                'Beijing_2.asm.framework.unityweb': 89457,
                'Beijing_2.asm.memory.unityweb': 1007260,
                'Beijing_2.data.unityweb': 19343219,
                'Beijing_2.wasm.code.unityweb': 7338464,
                'Beijing_2.wasm.framework.unityweb': 93787,
            },
        };
        window.mergedBlobUrls = {};
        window.assetsReady = false;

        async function mergeSplitFile(fileUrlBase, numParts = 2) {
            const partUrls = Array.from({ length: numParts }, (_, i) => 
                \`\${fileUrlBase}.part\${i + 1}\`
            );

            try {
                const responses = await Promise.all(
                    partUrls.map(url => fetch(url))
                );

                if (responses.some(r => !r.ok)) {
                    return null;
                }

                const parts = await Promise.all(
                    responses.map(r => r.arrayBuffer())
                );

                const combinedBlob = new Blob(parts, {
                    type: 'application/octet-stream'
                });

                return URL.createObjectURL(combinedBlob);
            } catch (error) {
                return null;
            }
        }

        function setupXHRInterceptor() {
            if (window.xhrInterceptorInstalled) {
                return;
            }
            
            const originalOpen = XMLHttpRequest.prototype.open;
            const originalSend = XMLHttpRequest.prototype.send;

            XMLHttpRequest.prototype.open = function(method, url, ...args) {
                this._url = url;
                this._method = method;
                this._args = args;
                
                let finalUrl = url;
                for (const [filename, blobUrl] of Object.entries(window.mergedBlobUrls)) {
                    if (url.includes(filename)) {
                        finalUrl = blobUrl;
                        break;
                    }
                }
                
                return originalOpen.call(this, method, finalUrl, ...args);
            };

            XMLHttpRequest.prototype.send = function(...args) {
                const xhr = this;
                
                if (!window.assetsReady) {
                    const checkReady = setInterval(() => { 
                        if (window.assetsReady) {
                            clearInterval(checkReady);
                            originalSend.apply(xhr, args);
                        }
                    }, 50);
                    return;
                }
                
                return originalSend.apply(this, args);
            };
            
            window.xhrInterceptorInstalled = true;
        }

        async function prepareGameAssets() {
            try {
                window.assetsReady = false;
                delete window.xhrInterceptorInstalled;
                window.mergedBlobUrls = {};
                
                setupXHRInterceptor();
                
                const filesToMerge = [
                    'Beijing_2.data.unityweb',
                    'Beijing_2.wasm.code.unityweb'
                ];
                 
                for (const filename of filesToMerge) {
                    const blobUrl = await mergeSplitFile(filename, 2);
                    if (blobUrl) {
                        window.mergedBlobUrls[filename] = blobUrl;
                    } 
                }
                
                window.assetsPrepared = true;
                window.assetsReady = true;
                
            } catch (error) {
                window.assetsPrepared = false;
                window.assetsReady = true;
            }
        }

        prepareGameAssets();

    <\/script>
</head>
<body>
    <script src="master-loader.js"><\/script>
</body>
</html>`
    },
    {
        label: "Snow Rider",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGtI2YTZv7l5NE9Ctu69X1nlL1Mrp94Q6MK93OoJSfQld4i9e4:https://geometrydashfullversion.io/data/image/game/snow-rider-3d/snow-rider-3d.jpg&s",
        // Your newly requested Snow Rider 3D runtime code embedded below:
        code: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Vrkids2009/snowrider3d@6b7c2b9167b592528b221428414e63f06c4640b9/TemplateData/style.css">
<script src="https://cdn.jsdelivr.net/gh/Vrkids2009/snowrider3d@6b7c2b9167b592528b221428414e63f06c4640b9/TemplateData/UnityProgress.js"><\/script>
<script src="https://cdn.jsdelivr.net/gh/Vrkids2009/snowrider3d@6b7c2b9167b592528b221428414e63f06c4640b9/Build/UnityLoader.js"><\/script>
<script>
	var gameInstance = UnityLoader.instantiate("gameContainer", "https://cdn.jsdelivr.net/gh/Vrkids2009/snowrider3d@6b7c2b9167b592528b221428414e63f06c4640b9/Build/SnowRider3D-gd-1.json", {onProgress: UnityProgress,Module:{onRuntimeInitialized: function() {UnityProgress(gameInstance, "complete")}}}); 
<\/script>
<div class="webgl-content">
	<div id="gameContainer" style="width: 100%; height: 100%; margin: auto"></div>
</div>`
    },
    { 
        label: "Baldi's Basics", 
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqBsLYMWGnVC_a0O41nypYfQ3ve_3EVjeyI-CFcHpCkF1YwCOr:https://upload.wikimedia.org/wikipedia/en/1/13/Baldis_Basics_in_Education_and_Learining_cover_art.webp&s", 
        // Your newly requested Baldi's Basics code embedded below:
        code: `<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/baldis-basics/">
    <title>Baldi's Basics</title>
    <link rel="icon" type="image/png" href="/favicon.ico" />
    <script type="text/javascript" src="/js/main.js"><\/script>

    <link rel="stylesheet" href="TemplateData/style.css" />
     <script>
    window.fileMergerConfig = {
      files: [
        { name: 'baldi.data.unityweb', parts: 2 },
        { name: 'baldi.wasm.code.unityweb', parts: 1 },
        { name: 'baldi.wasm.framework.unityweb', parts: 1 },
      ],
      basePath: 'unity/',
      debug: true
    };
  <\/script>
    <script src="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/merge.js"><\/script>
    <script src="TemplateData/UnityProgress.js"><\/script>
    <script src="baldi.js"><\/script>
    <script>
      var gameInstance = UnityLoader.instantiate("gameContainer", "baldi.json", {
        onProgress: UnityProgress,
        Module: {
          onRuntimeInitialized: function () {
            UnityProgress(gameInstance, "complete");
          },
        },
      });
    <\/script>
  </head>
  <body style="margin: 0;">
    <div class="webgl-content">
      <div id="unityContainer" style="width: 960px; height: 600px; padding: 0px; margin: 0px; border: 0px; position: relative; background: rgb(35, 31, 32);">
        <div id="gameContainer" style="width: 800px; height: 560px; margin: auto;"></div>
      </div>
      <script src="firebase-app.js"><\/script>
    </div>
  </body>
</html>` 
    },
    {
        label: "Brotato",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOOiZ_KXzxYE4izMxjaSF6LU0C2U3pPkQ8v-sUqXEphamEDgov:https://lookaside.fbsbx.com/lookaside/crawler/media/%3Fmedia_id%3D100090688111115&s",
        // Your newly requested Brotato runtime code embedded below:
        code: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>Brotato</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap" rel="stylesheet">

<style>
body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background-color: #000; }
#canvas { display: block; width: 100vw !important; height: 100vh !important; position: fixed; top: 0; left: 0; border: none; outline: none; object-fit: fill; }

#status { 
    position: absolute; 
    top: 30px; 
    left: 0; 
    width: 100%; 
    z-index: 10; 
    text-align: center; 
    font-family: 'Orbitron', sans-serif; 
    font-size: 22px;
    letter-spacing: 3px;
    background: linear-gradient(to right, #500, #550, #050, #055, #005, #505, #500);
    background-size: 200% auto;
    color: transparent;
    -webkit-background-clip: text;
    background-clip: text;
    animation: rainbow 3s linear infinite;
    pointer-events: none;
    text-shadow: 0 0 10px rgba(255,255,255,0.1);
}

#status i { margin-right: 15px; }

@keyframes rainbow { to { background-position: 200% center; } }
</style>
<script src="https://cdn.jsdelivr.net/gh/gzuidhof/coi-serviceworker@latest/coi-serviceworker.min.js"><\/script>
</head>
<body>
<canvas id="canvas"></canvas>
<div id="status">
    <i class="fas fa-compact-disc fa-spin"></i> LOADING: 0.00 / 163.00 MB
</div>

<script>
(function() {
'use strict';
const HASH = "49e46a50c1dbf11f78c7c9ee2659218d534ace63";
const BASE = \`https://cdn.jsdelivr.net/gh/shayderrr/newports@\${HASH}/\`;
const TOTAL_MB = "163.00"; 

const originalFetch = window.fetch;
const mergedData = {};
const pendingRequests = {};
let bytesLoadedSoFar = 0;

const statusEl = document.getElementById('status');

function updateStatus(currentBytes) {
    const currentMB = (currentBytes / 1048576).toFixed(2);
    statusEl.innerHTML = \`<i class="fas fa-sync-alt fa-spin"></i> LOADING: \${currentMB} / \${TOTAL_MB} MB\`;
}

window.fetch = function(url, ...args) {
    const u = url.toString();
    if (u.includes("index.pck") || u.includes("index.wasm")) {
        const f = u.includes(".pck") ? "index.pck" : "index.wasm";
        if (mergedData[f]) return Promise.resolve(new Response(mergedData[f]));
        return new Promise((resolve) => {
            if (!pendingRequests[f]) pendingRequests[f] = [];
            pendingRequests[f].push(resolve);
        });
    }
    return originalFetch(url, ...args);
};

async function merge(name, start, end) {
    const bufs = [];
    for (let i = start; i <= end; i++) {
        const url = BASE + encodeURIComponent(name + ".part" + i);
        const r = await originalFetch(url);
        if (!r.ok) throw new Error();
        const data = await r.arrayBuffer();
        bufs.push(data);
        bytesLoadedSoFar += data.byteLength;
        updateStatus(bytesLoadedSoFar);
    }
    const b = new Blob(bufs, { type: 'application/octet-stream' });
    mergedData[name] = b;
    if (pendingRequests[name]) {
        pendingRequests[name].forEach(res => res(new Response(b)));
        delete pendingRequests[name];
    }
}

async function init() {
    try {
        await merge("index.pck", 1, 8);
        await merge("index.wasm", 1, 2);
        
        const s = document.createElement('script');
        s.src = BASE + "index.js";
        s.onload = () => {
            const engine = new Engine({
                "args":[],
                "canvasResizePolicy":2,
                "executable":"index",
                "fileSizes":{"index.pck":144746880,"index.wasm":26156492},
                "focusCanvas":true
            });

            engine.startGame({
                onProgress: (current, total) => { 
                    if (total > 0) {
                        updateStatus(bytesLoadedSoFar); 
                    }
                }
            }).then(() => {
                statusEl.style.display = 'none';
                window.dispatchEvent(new Event('resize'));
            });
        };
        document.body.appendChild(s);
    } catch (e) {
        statusEl.innerHTML = \`<i class="fas fa-exclamation-triangle"></i> LOAD ERROR\`;
    }
}
init();
})();
<\/script>
</body>
</html>`
    },
    { label: "Cookie Clicker",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7qmSwE5ifJuYQq9Tos_Vytz0K6_i6NPxv8wiIa4fDFxjb2Eo:https://super142.wordpress.com/wp-content/uploads/2022/07/cookie-clicker.jpg&s",
    code: `<!DOCTYPE html>
<base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/cookieclicker/">
<html>
<head>

<script>
	var VERSION=2.058;
	var BETA=0;
	var SAVESUFFIX='';
	var App=typeof App==='undefined'?0:App;
	var PRESETMODS=[];
	var LOCAL=(App || !window.location.hostname || window.location.hostname!=='localhost' || window.location.hostname!=='127.0.0.1');
<\/script>

<!-- external -->
<script type="text/javascript">
	if (!LOCAL)
	{
		window.cookieconsent_options={"message":"Unsurprisingly, this website uses cookies for ads and traffic analysis.","dismiss":"Got it!","learnMore":"Learn more","link":"//orteil.dashnet.org/cookieconsentpolicy.html","target":"_blank","theme":"//orteil.dashnet.org/cookieconsent.css","domain":"dashnet.org"};
		
		var script=document.createElement('script');
		script.src='//cdnjs.cloudflare.com/ajax/libs/cookieconsent2/1.0.9/cookieconsent.min.js';
		document.head.appendChild(script);
	}
<\/script>

<!--<link href="https://fonts.googleapis.com/css?family=Kavoon&subset=latin,latin-ext" rel="stylesheet" type="text/css">-->
<style type="text/css">@font-face {font-family:Merriweather;font-style:normal;font-weight:900;src:url(/cf-fonts/s/merriweather/5.0.11/cyrillic/900/normal.woff2);unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;font-display:swap;}@font-face {font-family:Merriweather;font-style:normal;font-weight:900;src:url(/cf-fonts/s/merriweather/5.0.11/cyrillic-ext/900/normal.woff2);unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;font-display:swap;}@font-face {font-family:Merriweather;font-style:normal;font-weight:900;src:url(/cf-fonts/s/merriweather/5.0.11/vietnamese/900/normal.woff2);unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB;font-display:swap;}@font-face {font-family:Merriweather;font-style:normal;font-weight:900;src:url(/cf-fonts/s/merriweather/5.0.11/latin/900/normal.woff2);unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;font-display:swap;}@font-face {font-family:Merriweather;font-style:normal;font-weight:900;src:url(/cf-fonts/s/merriweather/5.0.11/latin-ext/900/normal.woff2);unicode-range:U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF;font-display:swap;}</style>

<!-- Facebook Pixel Code -->
	<script>
	if (!LOCAL)
	{
		!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
		n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
		n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
		t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
		document,'script','https://connect.facebook.net/en_US/fbevents.js');
		fbq('init', '357399801355203');
		fbq('track', 'PageView');
	}
	<\/script>
	<noscript><img height="1" width="1" style="display:none"
	src="https://www.facebook.com/tr?id=357399801355203&ev=PageView&noscript=1"></noscript>
<!-- end code -->
<!-- /external -->

<title>Cookie Clicker</title>
<!--
Code and graphics copyright Orteil, 2013-2026
Feel free to alter this code to your liking, but please do not re-host it, do not profit from it and do not present it as your own.
-->

<meta name="viewport" content="width=900, initial-scale=1">
<link rel="shortcut icon" href="img/favicon.ico" />
<script src="base64.js"><\/script>

<link href="style.css?v=10c" rel="stylesheet" type="text/css">
<script src="main2.js?v=13g"><\/script>

<!-- ad -->
<script type="text/javascript">
	if (LOCAL)
	{
		adsbygoogle=window.adsbygoogle={
			enabled:true,
			loaded:true,
			push:function(){return;},
			google_ad_client:"",
			enable_page_level_ads:true
		}
	}
<\/script>
<script src="showads.js"><\/script><!-- this just detects adblockers so we can adjust the layout and play nice -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"><\/script>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({
          google_ad_client: "ca-pub-5622691057838054",
          enable_page_level_ads: true
     });
<\/script>
<!-- /ad -->

<!--[if IE]>
<style type="text/css">
	#ifIE9{display:block;}
</style>
<![endif]-->

<!--[if lt IE9]><script src="excanvas.compiled.js"><\/script><![endif]-->
</head>
<body>

<div id="wrapper">

	<div id="topBar">
		<!--<div><a href="//dashnet.org" target="_blank" id="topbarDashnet">DashNet</a></div>-->
		<!--<div style="width:80px;"><div style="width:80px;height:32px;background:url(img/DashnetLogoTiny.png);position:absolute;left:0px;top:0px;pointer-events:none;opacity:0.5;"></div><a style="opacity:0;" href="//dashnet.org" target="_blank" id="topbarDashnet">DashNet</a></div>-->
		<div style="padding:0px;height:100%;"><a style="background:linear-gradient(0deg,rgba(95,22,255,0.5),rgba(182,22,255,0.25));height:24px;display:inline-block;padding:8px;padding-bottom:0px;font-variant:small-caps;color:#b76fff;text-shadow:0px 1px 2px #1b0031;" href="//dashnet.org" target="_blank" id="topbarDashnet">DashNet</a></div>
		<!--<div style="padding-left:58px;"><div style="width:56px;height:32px;background:url(img/CookieClickerLogoTiny.png);position:absolute;left:4px;top:0px;pointer-events:none;opacity:0.5;"></div>&trade; &copy; <a href="//orteil.dashnet.org" target="_blank" id="topbarOrteil">Orteil</a>, 2025</div>-->
		<!--<div><b style="font-weight:bold;">Cookie Clicker</b>&trade; &copy; <a href="//orteil.dashnet.org" target="_blank" id="topbarOrteil">Orteil</a>, 2025</div>-->
		<div><a href="">Cookie Clicker</a>&trade; &copy; <a href="//orteil.dashnet.org" target="_blank" id="topbarOrteil">Orteil</a>, 2026</div>
		<div><a href="https://orteil42.tumblr.com" target="_blank" id="topbarTumblr">tumblr</a></div>
		<div><a href="https://orteil42.bsky.social" target="_blank" id="topbarTwitter">bluesky</a></div>
		<div style="position:relative;"><div style="width:22px;height:32px;background:url(img/discord.png);position:absolute;left:0px;top:0px;pointer-events:none;"></div><a href="https://discordapp.com/invite/cookie" target="_blank" style="padding-left:16px;" id="topbarDiscord">Discord</a></div>
		<div style="position:relative;"><div style="width:25px;height:32px;background:url(img/weeHoodie.png);position:absolute;left:-2px;top:0px;pointer-events:none;"></div><a class="blueLink" href="https://www.redbubble.com/people/dashnet" target="_blank" style="padding-left:12px;" id="topbarMerch">Merch!</a></div>
		<div style="position:relative;display:none;font-weight:bold;" id="heralds"><div style="position:absolute;top:-4px;width:31px;height:39px;background:url(img/heraldFlag.png);left:50%;margin-left:-15px;pointer-events:none;"></div><div id="heraldsAmount" style="position:relative;z-index:10;text-shadow:0px 1px 0px #000,0px 0px 6px #ff00e4;color:#fff;">-</div></div>
		<div><a class="lightblueLink" style="font-weight:bold;" href="https://play.google.com/store/apps/details?id=org.dashnet.cookieclicker" target="_blank" id="topbarMobileCC">Cookie Clicker for Android</a></div>
		<div><a class="lightblueLink" style="font-weight:bold;" href="https://store.steampowered.com/app/1454400/Cookie_Clicker/" target="_blank" id="topbarSteamCC">Cookie Clicker on Steam</a></div>
		<!--<div><a href="//orteil.dashnet.org/randomgen/" target="_blank" id="topbarRandomgen">RandomGen</a></div>
		<div><a href="//orteil.dashnet.org/igm/" target="_blank" id="topbarIGM">Idle Game Maker</a></div>-->
		<div style="float:right;position:relative;"><div id="tinyglobe" style="position:absolute;top:-4px;width:22px;height:22px;background:url(img/tinyglobeSheet.gif);right:4px;top:4px;pointer-events:none;"></div><a id="changeLanguage" style="font-variant:small-caps;padding-right:20px;" onmouseover="INTERVAL_TINYGLOBE=setInterval(function(){var tinyglobe=document.getElementById('tinyglobe');tinyglobe.style.backgroundPosition=(parseInt(tinyglobe.style.backgroundPosition)-22)+'px';},30);" onmouseout="clearInterval(INTERVAL_TINYGLOBE);">Change language</a><script>document.getElementById('tinyglobe').style.backgroundPosition=(-[0,19,27][Math.floor(Math.random()*3)]*22)+'px';<\/script></div>
		<div id="topbarOtherVersions" style="float:right;z-index:10000000;" class="hoverer">
			Other versions
			<div class="hoverable">
				<a href="../" target="_blank" id="linkVersionLive">Live version</a>
				<a href="beta" target="_blank" id="linkVersionBeta">Try the beta!</a>
				<a href="//orteil.dashnet.org/cookieclicker/v10466" target="_blank" id="linkVersionOld">v. 1.0466</a>
				<a href="//orteil.dashnet.org/experiments/cookie/" target="_blank">Classic</a>
			</div>
		</div>
		<div id="topBarEnd" style="float:right;padding:0px;"></div>
	</div>
	<div id="game">
		<div id="versionNumber" class="title"></div>
		<script>document.getElementById('versionNumber').innerHTML='v. '+VERSION;<\/script>
		<div id="offGameMessageWrap">
			<div id="offGameMessage">
				<div id="loader">
					<div class="spinnyBig"></div>
					<div class="spinnySmall"></div>
					<div id="loading" class="title">Loading...</div>
					<div id="failedToLoad" class="title">This is taking longer than expected.<br>
					<div style="font-size:65%;line-height:120%;"><!-- error -->Slow connection? If not, please make sure your javascript is enabled, then refresh.<br>
					If problems persist, this might be on our side - wait a few minutes, then hit ctrl+f5!<!-- /error --></div></div>
					<div id="ifIE9" class="title" style="font-size:100%;line-height:120%;">Your browser may not be recent enough to run Cookie Clicker.<br>You might want to update, or switch to a more modern browser such as Chrome or Firefox.</div>
				</div>
			</div>
		</div>

		<canvas id="backgroundCanvas"></canvas>
		
		<div id="goldenCookie" class="goldenCookie"></div>
		<div id="seasonPopup" class="seasonPopup"></div>
		<div id="shimmers"></div>
		<div id="alert"></div>
		<div id="particles"></div>
		<div id="sparkles" class="sparkles"></div>
		<div id="notes"></div>
		<div id="darken"></div>
		<div id="toggleBox" class="framed prompt"></div>
		<div id="promptAnchor"><div id="prompt" class="framed"><div id="promptContent"></div><div id="promptClose" class="close" style="display:none;" onclick="PlaySound('snd/tickOff.mp3');Game.ClosePrompt();">x</div></div></div>
		<div id="ascend">
			<div id="ascendBG"></div>
			<div id="ascendZoomable"><div id="ascendContent"><div id="ascendUpgrades" style="position:absolute;"></div></div></div>
			<div id="ascendOverlay"></div>
		</div>
		
		<div id="debug"><div id="devConsole" class="framed"></div><div id="debugLog"></div></div>
		
		<div id="sectionLeft" class="inset">
			<canvas id="backgroundLeftCanvas" style="z-index:5;"></canvas>
			<div class="blackFiller"></div>
			<div class="blackGradient"></div>
			<div id="sectionLeftInfo"></div>
			<div id="cookies" class="title"></div>
			<div id="bakeryNameAnchor"><div id="bakeryName" class="title"></div></div>
			<div id="specialPopup" class="framed prompt offScreen"></div>
			<div id="buffs" class="crateBox"></div>
			<div id="cookieAnchor">
				<button id="bigCookie"></button>
				<div id="cookieNumbers"></div>
			</div>
			<div id="sectionLeftExtra"></div>
		</div>

		<div class="separatorLeft" id="leftBeam"></div>
		<div class="separatorRight" id="rightBeam"></div>

		<div id="sectionMiddle" class="inset">
			<div id="comments" class="inset title">
				<div id="prefsButton" class="panelButton"><div class="subButton">Options</div></div>
				<div id="statsButton" class="panelButton"><div>Stats</div></div>
				<div id="logButton" class="panelButton"><div>Info</div><div id="checkForUpdate">New update!</div></div>
				<div id="legacyButton" class="panelButton"><div class="subButton">Legacy</div><div id="ascendMeterContainer" class="smallFramed meterContainer"><div id="ascendMeter" class="meter filling"></div></div><div class="roundedPanel" id="ascendNumber"></div><div id="ascendTooltip" class="framed"></div></div>
				<div id="commentsText">
					<div id="commentsText1" class="commentsText"></div>
					<div id="commentsText2" class="commentsText"></div>
				</div>
				<div class="separatorBottom"></div>
			</div>
			<div id="centerArea">
				<div id="buildingsTitle" class="inset title zoneTitle">Buildings</div>
				<div id="buildingsMaster"></div>
				<div id="rows"></div>
				<div id="menu"></div>
			</div>
		</div>
		
		<div id="sectionRight" class="inset">
			<!-- ad -->
			<div class="ifNoAds" style="width:300px;text-align:center;padding:8px 0px;background:rgba(0,0,0,0.95);font-size:10px;opacity:0.5;text-shadow:0px 0px 2px #000,0px 1px 0px #000;text-align:center;">
				<!--Cookie Clicker is mainly supported by ads.<br>Consider unblocking our site!-->
			</div>
			<div id="smallSupport" style="width:300px;text-align:center;padding-bottom:40px;background:rgba(0,0,0,0.5);position:relative;z-index:100;">
				
				<!-- Cookie Clicker Header Responsive -->
				<ins class="adsbygoogle"
					 style="display:block;margin:auto;width:300px;max-height:300px;overflow:hidden;"
					 data-ad-client="ca-pub-5622691057838054"
					 data-ad-slot="4603093678"
					 data-ad-format="rectangle"
					 data-full-width-responsive="true"></ins>
				<script>
				(adsbygoogle = window.adsbygoogle || []).push({});
				<\/script>
				
				<script>
				if (!LOCAL)
				{
					document.addEventListener('DOMContentLoaded',function(){
						setTimeout(function(){
							var adSlot=document.querySelector("ins[data-ad-slot='4603093678']");
							if(typeof adsbygoogle == 'undefined' || (adSlot && adSlot.getAttribute('data-ad-status')=='unfilled'))
							{
								var backfill=document.createElement('div');backfill.innerHTML='<iframe style="border:none;" src="https://serve.app.playsaurus.com/ad-campaigns/9bf4f856-f25c-430d-88b3-b61dabefe175/embed" width="300" height="250" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer-when-downgrade"></iframe>';
								adSlot.parentNode.replaceChild(backfill,adSlot);
							}
						},3000);
					});
				}
				<\/script>
				
				<div class="supportComment">&#11165; Sponsored link &#11165;</div>
			</div>
			<!-- /ad -->
			<div id="store">
				<div id="storeTitle" class="inset title zoneTitle">Store</div>
				<div id="toggleUpgrades" class="storeSection upgradeBox"></div>
				<div id="techUpgrades" class="storeSection upgradeBox"></div>
				<div id="vaultUpgrades" class="storeSection upgradeBox"></div>
				<div id="upgrades" class="storeSection upgradeBox"></div>
				<div id="products" class="storeSection"></div>
			</div>
			<!-- ad -->
			<div id="detectAds" class="adBanner" style="background:transparent;width:1px;height:1px;"></div>
			<div id="support" style="margin-top:130px;">
				<div class="supportComment">&#11167; Sponsored links &#11167;</div>
				<div style="position:relative;">
				
					<div style="position:relative;z-index:100;min-height:250px;">
					
						<!-- Cookie Clicker Responsive -->
						<ins class="adsbygoogle"
							 style="display:block;margin:auto;"
							 data-ad-client="ca-pub-5622691057838054"
							 data-ad-slot="5257699793"
							 data-ad-format="auto"
							 data-full-width-responsive="true"></ins>
						<script>
						(adsbygoogle = window.adsbygoogle || []).push({});
						<\/script>
				
						<script>
						if (!LOCAL)
						{
							document.addEventListener('DOMContentLoaded',function(){
								setTimeout(function(){
									var adSlot=document.querySelector("ins[data-ad-slot='5257699793']");
									if(typeof adsbygoogle == 'undefined' || (adSlot && adSlot.getAttribute('data-ad-status')=='unfilled'))
									{
										var backfill=document.createElement('div');backfill.innerHTML='<iframe style="border:none;" src="https://serve.app.playsaurus.com/ad-campaigns/9bf13979-1171-4526-8e95-dcb2e0debbf9/embed" width="300" height="600" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer-when-downgrade"></iframe>';
										adSlot.parentNode.replaceChild(backfill,adSlot);
									}
								},3000);
							});
						}
						<\/script>
						
						<div style="height:32px;"></div>
						
						<div id="adPlaysaurus"></div>
						
						<div style="height:32px;"></div>
						
						<div id="adAQ"></div>
						
						<script>
						if (!LOCAL)
						{
							document.addEventListener('DOMContentLoaded',function(){
								<!-- Playsaurus banner -->
								document.getElementById('adPlaysaurus').innerHTML='<iframe class="ad" style="border:none;" src="https://serve.app.playsaurus.com/ad-campaigns/9bf75822-eb31-4650-90d3-3efeeb3d09c6/embed" width="300" height="64" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer-when-downgrade"></iframe>';
								
							
								<!-- AdventureQuest Worlds banner -->
								document.getElementById('adAQ').innerHTML='<a class="ad" id="aqad" href="http://www.aq.com/landing/cookie/?utm_campaign=AQW_CookieClicker&utm_source=CookieClicker" target="_blank" title="AdventureQuest Worlds" style="background:url(img/AQWorlds_CookieClicker_300x40.png) no-repeat;width:300px;height:64px;display:block;position:relative;margin:0px auto;"></a>';
							});
						}
						<\/script>
						
					</div>
					
				</div>
			</div>
			<!-- /ad -->
		</div>
		
		<div id="tooltipAnchor"><div id="tooltip" class="framed" onMouseOut="Game.tooltip.hide();"></div></div>
		<div id="preloadImages" style="display:none;"></div>

	</div>

</div>

<script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9bf37e3c0d41c1c8',t:'MTc2ODYyODE2Nw=='};var a=document.createElement('script');a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();<\/script></body>
</html>` },
    { label: "Level Devil",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGb3jLdljJKml-TQGKQHAvasjMpFvOikI7Xc8ctRSPWlNY2Tw:https://play-lh.googleusercontent.com/1zTWXjwCUeRmOVeqNnmrb-oR-KELGQMOLjrcZ2cXkQby8pQRpD5Wrng7Z8JPuWrsqQ%3Dw240-h480-rw&s", 
    code: `<!DOCTYPE html>
<html lang="en">
<base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@2ac7e5b354322a207bd059768f928ece8c9471c1/level%20devil/">
<head>
  <meta charset="utf-8">

  <title>Level Devil</title>

  <meta id="viewport" name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="robots" content="noindex,nofollow" />

  <link rel="shortcut icon" type="image/png" href="./favicon.png">
  <script src="./poki-sdk.js"><\/script>
  <script src="./Level Devil.js"><\/script>

  <script>
    window.addEventListener("touchmove", function(event) {
      event.preventDefault();
    }, {
      capture: false,
      passive: false
    });
    if (typeof window.devicePixelRatio != 'undefined' && window.devicePixelRatio > 2) {
      var meta = document.getElementById("viewport");
      meta.setAttribute('content', 'width=device-width, initial-scale=' + (2 / window.devicePixelRatio) + ', user-scalable=no');
    }
  <\/script>

  <style>
    html,
    body {
      margin: 0;
      padding: 0;
      height: 100%;
      overflow: hidden;
    }

    #openfl-content {
      background: #000000;
      width: 100%;
      height: 100%;
    }

    #progress {
      position: relative;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 50%;
    }
  </style>

</head>

<body>

  <noscript>This webpage makes extensive use of JavaScript. Please enable JavaScript in your web browser to view this page.</noscript>

  <div id="openfl-content"></div>

  <script>
    lime.embed("Level Devil", "openfl-content", 854, 480, {
      parameters: {}
    });
  <\/script>

</body>

</html>` },
    { label: "Tomb of the Mask",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA_xqYSFQMUNfiF31zab2ysY9MN3JSNs0np7Rp01yRIB3APsU:https://tombofthe-mask.com/upload/imgs/tomb-of-the-mask.png&s", 
    code: `<!DOCTYPE html>
<base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/tomb/">
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Tab</title>
  <link href="style.css" rel="stylesheet">
  <style>
    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      width: 100%;
      overflow: hidden; /* prevent scrollbars */
      background: black; /* optional: black background */
    }
    #gameContainer {
      width: 100vw;
      height: 100vh;
    }
  </style>
</head>
<body dir="ltr">
  <script src="UnityProgress.js"><\/script>
  <script src="UnityLoader.js"><\/script>
  <script>
    var gameInstance = UnityLoader.instantiate("gameContainer", "totm.json", {
      onProgress: UnityProgress,
      Module: {
        onRuntimeInitialized: function() {
          UnityProgress(gameInstance, "complete");
        }
      }
    });
  <\/script>

  <div class="webgl-content">
    <div id="gameContainer"></div>
  </div>
</body>
</html>` },
    { label: "Slope", 
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMDUQXKBz2QxNgu7ngMTAXxh5FxcQ2S07K0SD6eOG4Ok9aZqCf:https://sloperun2.io/data/image/game/slopegame.png&s",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Slope Game - Fullscreen</title>
<base target="_blank">

<!-- Unity styles -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/scheng123321/tmm-html5-cdn1@51a72f0faa2d9cd524a0c11b4ca368350f988458/slope/TemplateData/style.css">

<style>
html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background-color: #000; /* page background */
}

.webgl-content {
    width: 100%;
    height: 100%;
    position: relative;
}

#gameContainer {
    width: 100%;
    height: 100%;
    margin: 0 auto;
    background-color: #00000000; /* transparent before game loads */
    display: none; /* hidden until play button clicked */
    opacity: 0;
    transition: opacity 1s ease; /* smooth fade-in */
}

#run_game {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 350px;
    max-width: 80%;
    height: 80px;
    font-size: 28px;
    font-family: "Comic Sans MS", cursive, sans-serif;
    background: #00FF41; /* Neon green */
    color: #000; /* black text */
    border: none;
    border-radius: 10px;
    cursor: pointer;
    z-index: 1000;
    text-align: center;
    font-weight: bold;
    animation: pulse 1.2s infinite;
}

#run_game:hover {
    background: #008F11; /* darker green */
}

#run_game:focus {
    outline: none;
    box-shadow: 0 0 0 4px #cbd6ee;
}

/* Pulse animation for the button */
@keyframes pulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(1.05); }
}
</style>
</head>
<body>

<div class="webgl-content">
    <div id="gameContainer"></div>
</div>

<button id="run_game">CLICK TO PLAY</button>

<!-- Unity scripts -->
<script src="https://cdn.jsdelivr.net/gh/scheng123321/tmm-html5-cdn1@51a72f0faa2d9cd524a0c11b4ca368350f988458/slope/TemplateData/UnityProgress.js" defer><\/script>
<script src="https://cdn.jsdelivr.net/gh/scheng123321/tmm-html5-cdn1@51a72f0faa2d9cd524a0c11b4ca368350f988458/slope/TemplateData/unityloader41.js" defer><\/script>

<script>
document.getElementById('run_game').onclick = function() {
    const gameContainer = document.getElementById('gameContainer');
    gameContainer.style.display = 'block'; // show container

    // Fade-in effect
    setTimeout(() => {
        gameContainer.style.opacity = 1;
    }, 50);

    // Instantiate Unity with transparent WebGL
    UnityLoader.instantiate(
        "gameContainer",
        "https://cdn.jsdelivr.net/gh/scheng123321/tmm-html5-cdn1@51a72f0faa2d9cd524a0c11b4ca368350f988458/slope/Build/slope.json",
        {
            onProgress: UnityProgress,
            Module: {
                backgroundColor: [0,0,0,0] // transparent
            }
        }
    );

    this.remove(); // remove play button
};

// Keep Unity canvas fullscreen on window resize
window.addEventListener('resize', function() {
    const gameContainer = document.getElementById('gameContainer');
    gameContainer.style.width = window.innerWidth + 'px';
    gameContainer.style.height = window.innerHeight + 'px';
});
<\/script>

</body>
</html>` },
    { label: "OvO", imgUrl: "https://play-lh.googleusercontent.com/v7KwGdPjJGjJjRXn46sck4DwDBdKSeRzGN44CjiXUtKV0jjOi51Bt4wcXud0m-SkXg", 
    code: `<!DOCTYPE html>

<html>
<head>
	<!-- Google tag (gtag.js) -->
  <base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/ovomod/">
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-06HTML1QC5"><\/script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date()); 

        gtag('config', 'G-06HTML1QC5');
    <\/script>
    <meta charset="UTF-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
	<title>OvO</title>
	<!-- Standardised web app manifest -->
	<link rel="manifest" href="appmanifest.json" />
	
	<!-- Allow fullscreen mode on iOS devices. (These are Apple specific meta tags.) -->
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, minimal-ui" />
	<meta name="apple-mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-status-bar-style" content="black" />
	<link rel="apple-touch-icon" sizes="256x256" href="icon-256.png" />
	<meta name="HandheldFriendly" content="true" />
	
	<!-- Chrome for Android web app tags -->
	<meta name="mobile-web-app-capable" content="yes" />
	<link rel="shortcut icon" sizes="256x256" href="icon-256.png" />

    <!-- All margins and padding must be zero for the canvas to fill the screen. -->
	<style type="text/css">
		* {
			padding: 0;
			margin: 0;
		}
		html, body {
			background: #000;
			color: #fff;
			overflow: hidden;
			touch-action: none;
			-ms-touch-action: none;
		}
		canvas {
			touch-action-delay: none;
			touch-action: none;
			-ms-touch-action: none;
		}
    </style>
	
	<link href="animate.css" rel="stylesheet" type="text/css" />
	<link href="hmmg_layoutTransition.css" rel="stylesheet" type="text/css" />
	<link href="jquery.gritter.css" rel="stylesheet" type="text/css" />

</head> 
 
<body> 
	<div id="fb-root"></div>
	
	<script>
	// Issue a warning if trying to preview an exported project on disk.
	(function(){
		// Check for running exported on file protocol
		if (window.location.protocol.substr(0, 4) === "file")
		{
			alert("Exported games won't work until you upload them. (When running on the file:/// protocol, browsers block many features from working for security reasons.)");
		}
	})();
	<\/script>
	
	<!-- The canvas must be inside a div called c2canvasdiv -->
	<div id="c2canvasdiv">
	
		<!-- The canvas the project will render to.  If you change its ID, don't forget to change the
		ID the runtime looks for in the jQuery events above (ready() and cr_sizeCanvas()). -->
		<canvas id="c2canvas" width="640" height="640">
			<!-- This text is displayed if the visitor's browser does not support HTML5.
			You can change it, but it is a good idea to link to a description of a browser
			and provide some links to download some popular HTML5-compatible browsers. -->
			<h1>Your browser does not appear to support HTML5.  Try upgrading your browser to the latest version.  <a href="http://www.whatbrowser.org">What is a browser?</a>
			<br/><br/><a href="http://www.microsoft.com/windows/internet-explorer/default.aspx">Microsoft Internet Explorer</a><br/>
			<a href="http://www.mozilla.com/firefox/">Mozilla Firefox</a><br/>
			<a href="http://www.google.com/chrome/">Google Chrome</a><br/>
			<a href="http://www.apple.com/safari/download/">Apple Safari</a></h1>
		</canvas>
		
	</div>
	
	<!-- Pages load faster with scripts at the bottom -->
	
	<!-- Construct 2 exported games require jQuery. -->
	<script src="jquery-3.4.1.min.js"><\/script>
<script>
(function() {
    // Intercept ALL image creation
    var OriginalImage = window.Image;
    window.Image = function() {
        var img = new OriginalImage();
        img.crossOrigin = "anonymous";
        return img;
    };
    
    // Also intercept createElement for img tags
    var originalCreateElement = document.createElement.bind(document);
    document.createElement = function(tagName) {
        var element = originalCreateElement(tagName);
        if (tagName.toLowerCase() === 'img') {
            element.crossOrigin = "anonymous";
        }
        return element;
    };
})();
<\/script>
	<script src="GameAnalytics.js"><\/script>
	<script src="Tween.js"><\/script>
	<script src="html2canvas.min.js"><\/script>
	<script src="jquery.gritter.js"><\/script>
	<script src="howler.js"><\/script>

	
    <!-- The runtime script.  You can rename it, but don't forget to rename the reference here as well.
    This file will have been minified and obfuscated if you enabled "Minify script" during export. -->
	<script src="c7runtime.js"><\/script>

    <script>
		// Start the Construct 2 project running on window load. 
		jQuery(document).ready(function ()
		{			
			// Create new runtime using the c2canvas
			cr_createRuntime("c2canvas");
		});
		
		// Pause and resume on page becoming visible/invisible
		function onVisibilityChanged() {
			if (document.hidden || document.mozHidden || document.webkitHidden || document.msHidden)
				cr_setSuspended(true);
			else
				cr_setSuspended(false);
		};
		
		document.addEventListener("visibilitychange", onVisibilityChanged, false);
		document.addEventListener("mozvisibilitychange", onVisibilityChanged, false);
		document.addEventListener("webkitvisibilitychange", onVisibilityChanged, false);
		document.addEventListener("msvisibilitychange", onVisibilityChanged, false);
		
		function OnRegisterSWError(e)
		{
			console.warn("Failed to register service worker: ", e);
		};
		
		// Runtime calls this global method when ready to start caching (i.e. after startup).
		// This registers the service worker which caches resources for offline support.
		window.C2_RegisterSW = function C2_RegisterSW()
		{
			if (!navigator.serviceWorker)
				return;		// no SW support, ignore call
			
			try {
				navigator.serviceWorker.register("sw.js", { scope: "./" })
				.then(function (reg)
				{
					console.log("Registered service worker on " + reg.scope);
				})
				.catch(OnRegisterSWError);
			}
			catch (e)
			{
				OnRegisterSWError(e);
			}
		};
    <\/script>
	<script type="text/javascript">
		
        var VERSION = VERSION || (function(){
            return {
                version : function() {
                    return "CTLE"
                },
				skinVersion : function() {
					return "1.4.5"
				},
				replayVersion : function() {
					return "1.4.4"
				},
            };
        }());
    <\/script>
    <script src="https://cdn.jsdelivr.net/gh/Arjun99ab/ovo@main/src/modloaders/modloader.js" id="modloader" type="module" defer><\/script>
</body> 
</html> ` },
    { label: "Basketball Stars", imgUrl: "https://m.media-amazon.com/images/I/81BL1Hx2KuL.png", code: `<!DOCTYPE html>

<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <meta name="viewport" content="initial-scale=1, maximum-scale=1, user-scalable=no, shrink-to-fit=no" />
    <link rel="stylesheet" href="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/css/app.css" type="text/css" />
    <title>Basketball Stars</title>

    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
</head>

<body>
    <div id="content"></div>
    <div id="orientation"></div>
    <div id="loader">Loading ...</div>
    <script type="text/javascript" src="https://imasdk.googleapis.com/js/sdkloader/ima3.js"><\/script>

    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/nape.min.js">
        var nape ="nape.min.js";
    <\/script>

    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/jquery-3.1.1.min.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/easeljs-0.8.2.combined.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/bluebird.min.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/phaser.min.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/phaser-cachebuster.min.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/phaser-super-storage.min.js"><\/script>
    <script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/assets/lib/dragonBones.min.js"><\/script>


    <script type="text/javascript">
        var notIE11 = (typeof (Event) ==='function');

        window.SDK_OPTIONS = {
            gameId: "ycc9yyyfyazoiibce061j1b7jx91tt8a",
            onEvent: function (event) {
                switch (event.name) {
                    case "SDK_GAME_START":
                        // advertisement done, resume game logic and unmute audio
                        var event;
                        if (notIE11) {
                            event = new Event("SDK_GAME_START");
                        } else {
                            event = document.createEvent('Event');
                            event.initEvent('SDK_GAME_START', true, true);
                        }
                        document.getElementById("content").dispatchEvent(event);
                        break;
                    case "SDK_GAME_PAUSE":
                        // pause game logic / mute audio
                        var event;
                        if (notIE11) {
                            event = new Event("SDK_GAME_PAUSE");
                        } else {
                            event = document.createEvent('Event');
                            event.initEvent('SDK_GAME_PAUSE', true, true);
                        }
                        document.getElementById("content").dispatchEvent(event);
                        break;
                    case "SDK_READY":
                        // this event is triggered when your user doesn't want personalised targeting of ads and such
                        console.log("SDK_READY");
                        break;
                }
            },
        };
        (function (a, b, c) {
            var d = a.getElementsByTagName(b)[0];
            a.getElementById(c) || (a = a.createElement(b), a.id = c, a.src ="https://cdn.jsdelivr.net/gh/st39/sdk@main/sdk.js", d.parentNode.insertBefore(a, d))
        })(document, "script", "gamemonetize-sdk"); 
    <\/script>
<script type="text/javascript" src="https://36043189-480959866522093217.preview.editmysite.com/uploads/b/139890129-743801889220072865/files/bs.min.js"><\/script></body>
<script src="https://cdn.jsdelivr.net/gh/st39/sdk@main/api.js"><\/script>
</html>
`  },
    { label: "A Dance of Fire and Ice", imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzXfy8K_EISMw1ToIJehca8BAm-eB6yi5NQQ&s", code: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/paigerodeghero/academicwebsite@897c910c65e6c68b04c44a6b6eba0b99d0f2f2cf/TemplateData/style.css"> <script src="https://cdn.jsdelivr.net/gh/paigerodeghero/academicwebsite@897c910c65e6c68b04c44a6b6eba0b99d0f2f2cf/TemplateData/UnityProgress.js"><\/script> <script src="https://cdn.jsdelivr.net/gh/udbsite/adofai@f170efcb1b532312817e69f26ce3f84c99940238/Build/UnityLoader.js"><\/script> <script> var gameInstance = UnityLoader.instantiate("gameContainer", "https://cdn.jsdelivr.net/gh/udbsite/adofai@f170efcb1b532312817e69f26ce3f84c99940238/Build/adofaiii4.json", {onProgress: UnityProgress,Module:{onRuntimeInitialized: function() {UnityProgress(gameInstance, "complete")}}}); <\/script> <script src=""><\/script> <div class="webgl-content"> <div id="gameContainer" style="width: 100vw; height: 100vh"></div> </div>
`},
    { label: "Stickman Hook", imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsNFQoTZvnVufEDtZf6ByKcg7sSzx2pvU0g&s", 
code: `<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/google-class@cd06df26d3c4d9f73c8151fc13f7b2dc27f3adda/stickman-hook/">
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
    <style>
      html,
      body {
      position: absolute;
      top: 0px;
      left: 0px;
      margin: 0;
      padding: 0;
      border: 0;
      overflow: hidden;
      width: 100vw;
      height: 100vh;
      }
      canvas {
      width: 100%;
      }
    </style>
    <script src="poki3.js"><\/script>
  </head>
  <body>
    <script src="bundle.js"><\/script>
    <script defer src="https://static.cloudflareinsights.com/beacon.min.js/vcd15cbe7772f49c399c6a5babf22c1241717689176015" integrity="sha512-ZpsOmlRQV6y907TI0dKBHq9Md29nnaEIPlkf84rnaERnq6zvWvPUqr2ft8M1aS28oN72PdrCzSjY4U6VaAw1EQ==" data-cf-beacon='{"rayId":"91be7a7b6dbe0904","version":"2025.1.0","r":1,"token":"0e8becf3a433401faa232e8c05dfd1f4","serverTiming":{"name":{"cfExtPri":true,"cfL4":true,"cfSpeedBrain":true,"cfCacheStatus":true}}}' crossorigin="anonymous"><\/script>
  </body>
</html>
`},
    { label: "Jelly Truck", imgUrl: "https://play-lh.googleusercontent.com/uZ6mjT3ObsXsTfJDYRrIxJoa9QshLMGFFmYXweFjH1bEL8VHuvZBhaJ3gt1DzzmDbw", code: `<!DOCTYPE html> <html> <head> <meta charset="UTF-8" /> <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/fonts/fonts.css" /> <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/css/main.css" /> <link rel="icon" href="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/assets/launcher.png" type="image/png" /> <!-- Required Libraries and frameworks Starts --> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/lib/phaser.min.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/lib/box2d-plugin.min.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/util/AdvancedTiming.js"><\/script> <!-- Required Libraries and frameworks ends --> <!--script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/jellytruck.min.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/lib/mt.helper.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/lib/mt.data.js"><\/script--> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/main.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/bobydob/JSEngine@ccab02aecc4ce9b1f17441ee9d96bed6c6ba8144/build/j-tr/boot.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/bobydob/JSEngine@ccab02aecc4ce9b1f17441ee9d96bed6c6ba8144/build/j-tr/load.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/game.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/JellyPeace.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/Jelly.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/state/menu.js"><\/script> <!--script type="text/javascript" src="js/state/play.js"><\/script>--> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/state/demo.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/util/common.js"><\/script> <!-- Level data starts --> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level01.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level02.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level03.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level04.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level05.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level06.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level07.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level08.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level09.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level10.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level11.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level12.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level13.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level14.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level15.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level16.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level17.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level18.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level19.js"><\/script> <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/js/levels/level20.js"><\/script> <!-- Level data starts --> <style type="text/css"> body { overflow: hidden; } .no-select { -webkit-touch-callout: none; /* iOS Safari */ -webkit-user-select: none; /* Safari */ -khtml-user-select: none; /* Konqueror HTML */ -moz-user-select: none; /* Old versions of Firefox */ -ms-user-select: none; /* Internet Explorer/Edge */ user-select: none; /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */ } </style> <script type="text/javascript"> setTimeout(function(){ if(document.getElementsByTagName("canvas").length) { document.getElementsByTagName("canvas")[0].classList.add("no-select") } }, 2000); <\/script> <script type="text/javascript"> function setUserAgent(window, userAgent) { // Works on Firefox, Chrome, Opera and IE9+ if (navigator.__defineGetter__) { navigator.__defineGetter__("userAgent", function () { return userAgent; }); } else if (Object.defineProperty) { Object.defineProperty(navigator, "userAgent", { get: function () { return userAgent; } }); } // Works on Safari if (window.navigator.userAgent !== userAgent) { var userAgentProp = { get: function () { return userAgent; } }; try { Object.defineProperty(window.navigator, "userAgent", userAgentProp); } catch (e) { window.navigator = Object.create(navigator, { userAgent: userAgentProp }); } } } if(window.navigator.userAgent.indexOf("Safari")>=0 && "ontouchstart" in window && window.navigator.userAgent.indexOf("iPhone")== -1) { //var userAgent = window.navigator.userAgent.replace("Macintosh", "iPad"); var userAgent = "Mozilla/5.0 (iPad; CPU OS 13_1_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Mobile/15E148 Safari/604.1"; setUserAgent(window,userAgent); } <\/script> </head> <body> <span id="preload-font"></span> <div id="orientation"></div> <div id="msg"> <img src="https://cdn.jsdelivr.net/gh/MopNop/jello@6fc0bb6fff02f6a562752375b847a9e4ffb50c22/jellytruck/assets/Loading/jt.png"/> <p>Unfortunately,<br/> Jelly Truck doesn’t work <br/>in your web browser.<br/><br/>Please use a <br/>different browser <br/>and try again!</p> </div> <script>function fnSendMsg(evt){ window.parent.postMessage('keypress-from-game', '*'); } document.body.addEventListener('click', function(event) { fnSendMsg(event); }); document.addEventListener('keypress', function(event) { fnSendMsg(event); }); document.addEventListener('keydown', function (e) { fnSendMsg(event); }); document.addEventListener('keyup', function (e) { fnSendMsg(event); }); 
<\/script></body> </html>
` },
    { label: "Temple Run 2", imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkWWs0bLNOLbjU99YSNRHoR-68EvtXBNs2Bg&s", code: `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />
        <base href="https://cdn.jsdelivr.net/gh/genizy/google-class/temple-run-2/">
        <title>Temple Run 2</title>
        <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/genizy/google-class/temple-run-2/global.css" />
        <link rel="manifest" href="https://cdn.jsdelivr.net/gh/genizy/google-class/temple-run-2/appmanifest.json">
        <link rel="icon" href="https://cdn.jsdelivr.net/gh/genizy/google-class/temple-run-2/img/og-icon.png">
        <style>
            html,
            body {
                overflow: hidden;
                width: 100%;
                height: 100%;
                min-height: 100%;
                max-height: 100%;
                position: absolute;
                top: 0;
                left: 0;
                margin: 0;
                padding: 0;
                -webkit-text-size-adjust: none;
                touch-action: pan-x pan-y;
            }
        </style>
        <script defer src="https://cdn.jsdelivr.net/gh/genizy/google-class/temple-run-2/bundle.js"><\/script>
    </head>
    <body></body>
</html>
` },
    { label: "Recoil", imgUrl: "https://www.fancade.com/images/5E9F40DA7F9C9FA8.jpg", code: `<html lang="en-us">
<base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/recoil/">
<head>
	<meta charset="utf-8">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Recoil Unblocked </title>
	<meta name="description" content="">
	<meta name="google" content="notranslate">
	<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
	<link rel="stylesheet" href="webapp/fancade.css">
	<link rel="icon" href="webapp/favicon.ico">
	<script src="patch/poki-sdk.js"><\/script>
</head>

<body id="body">
	<div id="modal_parent">
		<div id="modal_content"><span id="modal_close_button">&times;</span>
			<div id="store_link_modal_content" class="modal_inner"></div>
			<div id="share_file_modal_content" class="modal_inner"></div>
		</div>
	</div>
	<div id="canvas_border" class="emscripten_border">
		<div id="play_content" class="middle center">
			<div class="edge">
				<div class="box">
					<div class="black"><img src="webapp/cover.jpg" class="cover">
						<p class="title">Recoil</p>
						<p class="author">Martin Magni</p>
					</div>
				</div>
			</div>
			<div id="progress_or_play"><progress id="progress" class="loading" value="0" max="100"></progress></div>
			<p class="description"></p>
		</div><canvas class="emscripten" id="canvas" tabindex="-1"></canvas>
		<div id="gradient"></div>
		<div id="webview_content"></div>
	</div>
	<script type="text/javascript" src="webapp/source_min.js" crossorigin="anonymous"><\/script>
	<script type="text/javascript" src="webapp/index.js" crossorigin="anonymous"><\/script>
</body>

</html>
` }, 
    { label: "Big Tower Tiny Square", imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzT2u-qaBLDXSXO9HsWll_EE26vB7TpDhpyg&s", code:   `<html manifest="offline.appcache">
<head>
    <meta charset="UTF-8" />
 <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
<!-- Allow fullscreen mode on iOS devices. (These are Apple specific meta tags.) -->
 <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, minimal-ui" />
 <meta name="apple-mobile-web-app-capable" content="yes" />
 <meta name="apple-mobile-web-app-status-bar-style" content="black" />
 <meta name="HandheldFriendly" content="true" />
 
 <!-- Chrome for Android web app tags -->
 <meta name="mobile-web-app-capable" content="yes" />

    <!-- All margins and padding must be zero for the canvas to fill the screen. -->
 <style type="text/css">
  * {
   padding: 0;
   margin: 0;
  }
  html, body {
   background: #000;
   color: #fff;
   overflow: hidden;
   touch-action: none;
   -ms-touch-action: none;
  }
  canvas {
   touch-action-delay: none;
   touch-action: none;
   -ms-touch-action: none;
  }
    </style>
 

</head> 
 
<body> 
 <div id="fb-root"></div>
 
 <script>
 // Issue a warning if trying to preview an exported project on disk.
 (function(){
  // Check for running exported on file protocol
  if (window.location.protocol.substr(0, 4) ==="file")
  {
   alert("Exported games won't work until you upload them. (When running on the file:/// protocol, browsers block many features from working for security reasons.)");
  }
 })();
 <\/script>
 
 <!-- The canvas must be inside a div called c2canvasdiv -->
 <div id="c2canvasdiv">
 
  <!-- The canvas the project will render to.  If you change its ID, don't forget to change the
  ID the runtime looks for in the jQuery events above (ready() and cr_sizeCanvas()). -->
  <canvas id="c2canvas" width="1920" height="1080">
   <!-- This text is displayed if the visitor's browser does not support HTML5.
   You can change it, but it is a good idea to link to a description of a browser
   and provide some links to download some popular HTML5-compatible browsers. -->
   <h1>Your browser does not appear to support HTML5.  Try upgrading your browser to the latest version.  <a href="http://www.whatbrowser.org">What is a browser?</a>
   <br/><br/><a href="http://www.microsoft.com/windows/internet-explorer/default.aspx">Microsoft Internet Explorer</a><br/>
   <a href="http://www.mozilla.com/firefox/">Mozilla Firefox</a><br/>
   <a href="http://www.google.com/chrome/">Google Chrome</a><br/>
   <a href="http://www.apple.com/safari/download/">Apple Safari</a></h1>
  </canvas>
  
 </div>
 
 <!-- Pages load faster with scripts at the bottom -->
 
 <!-- Construct 2 exported games require jQuery. -->
 <script src="https://cdn.jsdelivr.net/gh/OutRed/outredgames@2fe3381b1dde77159e2205f0127ea8a6647e77a2/g/assets/btts/jquery-2.1.1.min.js"><\/script>


 
    <!-- The runtime script.  You can rename it, but don't forget to rename the reference here as well.
    This file will have been minified and obfuscated if you enabled "Minify script" during export. -->
 <script src="https://cdn.jsdelivr.net/gh/bobydob/godotpack@4c6d9fa05fc283afaf4339211ea7d441488efad7/side/big-tts/btts.js"><\/script>

    <script>
  // Start the Construct 2 project running on window load.
  jQuery(document).ready(function ()
  {   
   // Create new runtime using the c2canvas
   cr_createRuntime("c2canvas");
  });
  
  // Pause and resume on page becoming visible/invisible
  function onVisibilityChanged() {
   if (document.hidden || document.mozHidden || document.webkitHidden || document.msHidden)
    cr_setSuspended(true);
   else
    cr_setSuspended(false);
  };
  
  document.addEventListener("visibilitychange", onVisibilityChanged, false);
  document.addEventListener("mozvisibilitychange", onVisibilityChanged, false);
  document.addEventListener("webkitvisibilitychange", onVisibilityChanged, false);
  document.addEventListener("msvisibilitychange", onVisibilityChanged, false);
  
  function OnRegisterSWError(e)
  {
   console.warn("Failed to register service worker: ", e);
  };
  
  // Runtime calls this global method when ready to start caching (i.e. after startup).
  // This registers the service worker which caches resources for offline support.
  window.C2_RegisterSW = function C2_RegisterSW()
  {
   if (!navigator.serviceWorker)
    return;  // no SW support, ignore call
   
   try {
    navigator.serviceWorker.register("sw.js", { scope: "./" })
    .then(function (reg)
    {
     console.log("Registered service worker on " + reg.scope);
    })
    .catch(OnRegisterSWError);
   }
   catch (e)
   {
    OnRegisterSWError(e);
   }
  };
    <\/script>
</body> 
</html>
`},
    { label: "Big Tower Tiny Square 2", imgUrl: "https://www.coolmathgames.com/sites/default/files/BigTowerTinySquare2_OG-logo.jpg", code: `<!DOCTYPE html>


<!-- Ultimate Game Stash file--> 
<!-- For the regularly updating doc go to https://docs.google.com/document/d/1_FmH3BlSBQI7FGgAQL59-ZPe8eCxs35wel6JUyVaG8Q/ --> 


<html><head><script src="//www.google.com/jsapi"><\/script><script>window.parent.maeExportApis_();<\/script>
<base href="https://cdn.jsdelivr.net/gh/bubbls/ruffle@716475a57912e1ed4ac40db3a155b5e862be48ad/btts22/">

    <meta charset="UTF-8">
    <title>Big Tower Tiny Square 2</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover">
	<script async="" src="https://www.googletagmanager.com/gtag/js?id=G-MENBM6GSNY"><\/script><script>function gtag(){dataLayer.push(arguments)}window.dataLayer=window.dataLayer||[],gtag("js",new Date),gtag("config","G-MENBM6GSNY")<\/script>

    <link rel="stylesheet" href="style.css" type="text/css">
<style type="text/css">#button {
  display:none;
}
.imgb_vis {
  animation: imgb-animation 7s linear;
}
@keyframes imgb-animation {
  10% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(100px);
  }
  90% {
    transform: translateX(100px);
  }
  100% {
    transform: translateX(0);
  }
}</style><script type="module" src="c3runtime.js"><\/script></head><body style="">

<script src="box2d.wasm.js"><\/script>
<script>
  window.addEventListener("keydown", function(e) {
      if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].indexOf(e.code) > -1) {
          e.preventDefault();
      }
  }, false);
<\/script>
<noscript>
    <div id="notSupportedWrap">
        <h2 id="notSupportedTitle">This content requires JavaScript</h2>
        <p class="notSupportedMessage">JavaScript appears to be disabled. Please enable it to view this content.</p>
    </div>
</noscript>
<script src="supportcheck.js"><\/script>
<script src="offlineclient.js" type="module"><\/script>
<script src="main.js" type="module"><\/script>
<script src="register-sw.js" type="module"><\/script>
` },
    { label: "Crossy Road", imgUrl: "https://static1.squarespace.com/static/5cedd5e7c6e7df0001bbb67c/t/675b681dbe3e687a57ff005c/1734043683478/CrossyRoad_Banner.png?format=1500w", code: `<!DOCTYPE html>
<html lang="en">
<head>
  <base href="https://cdn.jsdelivr.net/gh/bubbls/youtube-playables@latest/crossy-road/">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="ie=edge">
  <title>Crossy Road</title>

  <!-- Load the YouTube Playables SDK as the first script -->
  <script src="https://cdn.jsdelivr.net/gh/bubbls/youtube-playables@main/ytgame.js" nonce="2KHli9LrFFijH2jCb5SkMw"><\/script>

  <!-- Load game's CSS file. -->
  <link rel="stylesheet" href="style.css" nonce="2KHli9LrFFijH2jCb5SkMw">

   <!-- Core libraries like Three.js -->
  <script src="scripts/three.min.js" nonce="2KHli9LrFFijH2jCb5SkMw"><\/script>

  <!-- Main game script -->
  <script src="scripts/game.min.js" nonce="2KHli9LrFFijH2jCb5SkMw"><\/script>

  <!-- Additional scripts -->
  <script src="scripts/extra.min.js" nonce="2KHli9LrFFijH2jCb5SkMw"><\/script>
  <script src="scripts/bootstrap.min.js" nonce="2KHli9LrFFijH2jCb5SkMw"><\/script>
</head>

<body>
  <canvas id="canvas"></canvas>
  <div id="build-number"></div>  <!-- delete this when not in testing -->

  
</body>
</html>
` },
    { label: "Geometry Dash", imgUrl: "https://play-lh.googleusercontent.com/StEbdIF-rV4EoYfIdaP07zClA50KSs-i9o12kceyecfw8R0nwYfzqV64h3UlEzh_fCqxyNCj7Bb7ro86pfYDsSU", code: `<!DOCTYPE html>

<html lang="en-US">

<head>
  <base href="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@main/gdlite/">
    <title>Geometry Dash</title>
    <link rel="icon" type="image/png" href="https://e3334afd.cf-nate.pages.dev/0/g/geodash/game/splash.png">
    <meta name="description" content="Play Geometry Dash Lite Online For Free on Chromebook, PC, Windows, Desktop in Chrome and modern browsers.">
    <link rel="canonical" href="https://gamecomets.com/game/geometry-dash-lite/" />
    <meta name="robots" content="noindex, nofollow">
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="themes/geometrydashlite.io/rs/css/home.css?v=1">
</head>
<meta name="cf-2fa-verify" content="GpoihhhSRQknehLQkEtXM">

<body>
    <style>
        html {
            box-sizing: border-box;
        }
        
        *,
        *:before,
        *:after {
            box-sizing: inherit;
        }
        
        body {
            margin: 0;
            background-image: linear-gradient(rgb(0, 0, 0), rgb(0, 102, 255));
            overflow: hidden;
        }
        
        #gameContainer {
            width: 100vw;
            height: 100vh;
        }
        
        canvas {
            width: 100%;
            height: 100%;
            display: block;
        }
        
        canvas+* {
            z-index: 2;
        }
        
        .container {
            max-width: 1600px;
            position: relative;
        }
        
        .posImg {
            position: absolute;
            top: 0;
            width: 100%;
            height: 100%;
        }
        
        .logo {
            position: absolute;
            display: block;
            max-width: 100vw;
            max-height: 70vh;
            top: 300px;
        }
        
        .pos_progress {
            position: absolute;
            bottom: 15%;
            width: 100%;
        }
        
        .progress {
            margin: 1.5em auto;
            max-width: 436px;
            height: auto;
            display: none;
            position: relative;
        }
        
        .full {
            width: 97%;
            transform-origin: top left;
        }
        
        .box_process {
            width: 100%;
        }
        
        .process {
            width: 98%;
        }
        
        .progress .posfull,
        .progress .posbox {
            position: absolute;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .progress .posfull {
            top: 8px;
            z-index: 1;
        }
        
        .progress .posbox {
            top: 0;
            z-index: 2;
        }
        
        #loader {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background-image: linear-gradient(rgb(0, 0, 0), rgb(0, 102, 255));
        }
        
        .loading-bar {
    width: 450px;
    height: 24px;
    border: 3px solid white;
    border-radius: 12px;
    overflow: hidden;
    background: rgba(255,255,255,0.15);
    margin: auto;
}

#loadingFill {
    width: 0%;
    height: 100%;
    background: linear-gradient(90deg, #00ff66, #00ccff);
    transition: width 0.2s ease;
}

#loadingText {
    color: white;
    font-family: Arial, sans-serif;
    font-size: 20px;
    text-align: center;
    margin-top: 10px;
    font-weight: bold;
}
        
        .pos_spinner {
            position: absolute;
            top: 70%;
            left: 50%;
            transform: translate(-30%, -50%);
        }
        
        .spinner,
        .spinner:after {
            display: none;
            border-radius: 50%;
            width: 5em;
            height: 5em;
        }
        
        .spinner {
            margin: 10px;
            font-size: 10px;
            position: relative;
            text-indent: -9999em;
            border-top: 1.1em solid rgba(255, 255, 255, 0.2);
            border-right: 1.1em solid rgba(255, 255, 255, 0.2);
            border-bottom: 1.1em solid rgba(255, 255, 255, 0.2);
            border-left: 1.1em solid #ffffff;
            transform: translateZ(0);
            animation: spinner-spin 1.1s infinite linear;
        }
        
        @keyframes spinner-spin {
            0% {
                transform: rotate(0deg);
            }
            100% {
                transform: rotate(360deg);
            }
        }
    </style>
    <div id="gameContainer"></div>
    <div id="loader"><img class="logo" src="image/loading.png?v=1">
        <div class="spinner"></div>
        <div class="pos_progress">
    <div class="loading-bar">
        <div id="loadingFill"></div>
    </div>
    <div id="loadingText">0%</div>
</div>
        <script>
      window.fileMergerConfig = {
        files: [
          { name: 'GeometryDashLite.data.unityweb', parts: 2 },
          { name: 'GeometryDashLite.wasm.code.unityweb', parts: 1 },
          { name: 'GeometryDashLite.wasm.framework.unityweb', parts: 1 },
        ],
        basePath: 'Build/',
        debug: true
      };  
      <\/script>
    <script src="https://cdn.jsdelivr.net/gh/bubbls/UGS-Assets@ac5cdfc0042aca584e72619375b4aca948a9243c/merge.js"><\/script>
        <script src="Build/UnityLoader.js"><\/script>
        <script>
            var gameInstance = UnityLoader.instantiate("gameContainer", "Build/GeometryDashLite.json", {
                onProgress: UnityProgress
            });

            function UnityProgress(gameInstance, progress) {
                if (!gameInstance.Module) {
                    return;
                }
                const loader = document.querySelector("#loader");
                if (!gameInstance.progress) {
                    gameInstance.progress = true;
                    loader.querySelector(".spinner").style.display = "none";
                }
                const fill = document.getElementById("loadingFill");
const text = document.getElementById("loadingText");

fill.style.width = (progress * 100) + "%";
text.textContent = Math.floor(progress * 100) + "%";
                if (progress === 1 && !gameInstance.removeTimeout) {
                    gameInstance.removeTimeout = setTimeout(function() {
                        loader.style.display = "none";
                    }, 2000);
                }
            }
        <\/script>
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                let buttondiv = document.getElementsByTagName('button');
                for (let i = 0; i < buttondiv.length; i++) {
                    if (buttondiv[i].innerHTML == "OK") {
                        buttondiv[i].click();
                    }
                }
                setTimeout(function() {
                    let buttonok = document.getElementsByTagName('button');
                    for (let i = 0; i < buttondiv.length; i++) {
                        if (buttonok[i].innerHTML == "OK") {
                            buttonok[i].click();
                        }
                    }
                }, 1000);
            });
        <\/script>
        <script src="themes/geometrydashlite.io/rs/js/jquery-3.4.1.min.js"><\/script>
        <script>
            function ToggleInfo() {
                if ($('button.hide-main-panel').children('i')[0].textContent != 'Info') {
                    $("div.main-panel").css('width', '0px');
                    $("div.main-panel-ads").css('display', 'none');
                    $("div.main-panel-content").css('display', 'none');
                    $('button.hide-main-panel').children('i').html('Info');
                    console.log('Info');
                } else {
                    $("div.main-panel").css('width', $("div.main-panel").css('max-width'));
                    $("div.main-panel-ads").css('display', 'block');
                    $("div.main-panel-content").css('display', 'block');
                    $('button.hide-main-panel').children('i').html('>>');
                    console.log('>>');
                }
            }

            function ShowInfo() {
                $("div.main-panel").css('width', $("div.main-panel").css('max-width'));
                $("div.main-panel-ads").css('display', 'block');
                $("div.main-panel-content").css('display', 'block');
                $('button.hide-main-panel').children('i').html('>>');
            }

            function HideInfo() {
                $("div.main-panel").css('width', '0px');
                $("div.main-panel-ads").css('display', 'none');
                $("div.main-panel-content").css('display', 'none');
                $('button.hide-main-panel').children('i').html('Info');
            }
            $('button.hide-main-panel').click(function() {
                console.log('a');
                ToggleInfo();
            });
        <\/script>
</body>

</html>
` },
    { label: "Jetpack Joyride", imgUrl: "https://upload.wikimedia.org/wikipedia/en/9/90/Jetpack_Joyride_iOS.png", code: `<!DOCTYPE html>  
<html>
    <head>  
        <meta charset="utf-8" />
        <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests">
        <title> Jetpack Joyride </title>
        <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/genizy/jride@475e65ec2f642cf50bb80f09f4f4188cf8c26faa/css/styles.css">
        <meta name="viewport" content="user-scalable=no"/>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/genizy/jride@475e65ec2f642cf50bb80f09f4f4188cf8c26faa/h5Sdk.js"><\/script>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/genizy/jride@475e65ec2f642cf50bb80f09f4f4188cf8c26faa/engine/phaser-3.24.1.min.js"><\/script>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/gh/genizy/jride@475e65ec2f642cf50bb80f09f4f4188cf8c26faa/game3.js"><\/script>
    </head>
     <body>
        <div class="fontLoader" style="font-family: jetpackia;">-</div>
        <img id="rotate_image" src="https://cdn.jsdelivr.net/gh/genizy/jride@475e65ec2f642cf50bb80f09f4f4188cf8c26faa/img/HB_ic_rotateScreen.png" alt="rotate_screen" class="center">
        <div id="content">
            <div id="phaser-canvas"></div>
        </div>        
    <style id="injectStyles">html, body{ background: none !important; }</style>
</body>
</html>  
` },                                                                                                 
    { label: "Super Mario 64", imgUrl: "https://e.snmc.io/lk/o/x/15f80bc5703e1482a05054ae9f9a93cd/5276953", code: `<html>


<!-- Ultimate Game Stash file--> 
<!-- For the regularly updating doc go to https://docs.google.com/document/d/1_FmH3BlSBQI7FGgAQL59-ZPe8eCxs35wel6JUyVaG8Q/ -->



<head>
	<script src="//www.google.com/jsapi"><\/script>
	<script>
		window.parent.maeExportApis_();
	<\/script>

	<style>
		body {
			overflow: hidden;
			background: #000000;
			margin-top: 0;
			margin-left: 0;
			color: #000000;
		}

		#startButton {
			display: block;
			width: 160px;
			height: 40px;
			background-color: #4CAF50;
			color: white;
			text-align: center;
			text-decoration: none;
			font-size: 16px;
			margin: 20px auto;
			padding: 10px 20px;
			border: none;
			border-radius: 8px;
			cursor: pointer;
			font-family: 'Press Start 2P', cursive;
			box-shadow: 0px 0px 10px 2px #000000;
		}
	</style>
	<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&amp;display=swap" rel="stylesheet">
	<style type="text/css">
		#button {
			display: none;
		}

		.imgb_vis {
			animation: imgb-animation 7s linear;
		}

		@keyframes imgb-animation {
			10% {
				transform: translateX(0);
			}

			20% {
				transform: translateX(100px);
			}

			90% {
				transform: translateX(100px);
			}

			100% {
				transform: translateX(0);
			}
		}
	</style>
</head>

<body>
	<div style="width: 100vw; height: 100vh;max-width:100%">
		<div id="game" style="display: none;"></div>
		<button id="startButton">PLAY</button>
	</div>
	<script>
		document.getElementById("game").style.display = "none";
            function startGame() {
                document.getElementById("game").style.display = "block";
                document.getElementById("startButton").style.display = "none";
                EJS_player = "#game";
                EJS_core = "parallel_n64";
                EJS_color = "#000000";
                EJS_startOnLoaded = true;
                EJS_pathtodata = "https://cdn.jsdelivr.net/gh/genizy/emu@master/";
                EJS_gameUrl = "https://cdn.jsdelivr.net/gh/bubbls/clsm64@139e09e38eb3e7783095eee30fdf75b18ee59e02/Super%20Mario%2064%20(USA).zip";
                EJS_defaultOptions = {
        vsync: "disabled"
}
                loadGame(); 
            }
            document.getElementById("startButton").addEventListener("click", startGame);
            function loadGame() {
                var script = document.createElement("script");
                script.src = "https://cdn.jsdelivr.net/gh/genizy/emu@master/loader.js";
                document.body.appendChild(script);
		var script = document.createElement("script");
                script.src = "https://cdn.jsdelivr.net/gh/a456pur/seraph@ae2fcc6d6a9cd051654fcc0519080db1f79cf2a7/storage/js/cloak.js";
                document.body.appendChild(script);
            }
	<\/script>` },
    { label: "Drift Boss", imgUrl: "https://m.media-amazon.com/images/I/71Rvyj1gI1L.png", code: `<div class="frame-box-game" id="frame-container" style="">
<style>#loader_game_iframe{display:inline-block;width:15px;aspect-ratio:1;border-radius:50%;animation:1s linear infinite alternate l5}@keyframes l5{0%{box-shadow:20px 0 #818181,-20px 0 #0002;background:#818181}33%{box-shadow:20px 0 #818181,-20px 0 #0002;background:#0002}66%{box-shadow:20px 0 #0002,-20px 0 #818181;background:#0002}100%{box-shadow:20px 0 #0002,-20px 0 #000;background:#000}}.game-preview,.game-preview-bgi,.game_area_frame{top:0;height:100%;width:100%;left:0}.close_mobile_box img,.close_mobile_box svg{width:24px;height:24px}.is_mobile .game-preview-bgi{filter:unset}.close_mobile_box.hide,.is_mobile .game-preview__logo{display:none}.game_area_frame{display:flex;align-items:center;justify-content:center;background:#0a0a0a;z-index:1;overflow:hidden;border:0;position:fixed;right:0;bottom:0}.game-preview{position:absolute;overflow:hidden;z-index:1}.game-preview-bgi{position:absolute;z-index:10;background-position:center;background-size:cover;filter:blur(10px)}.game-preview__content{position:relative;z-index:20;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;height:100%;background-color:rgb(0 0 0 / .6)}.play-btn,.play-btn__ctrl{position:relative;height:50px}.game-preview__logo img{border-radius:8px;-webkit-box-shadow:0 0 1rem 0 #fff;box-shadow:0 0 1rem 0 #fff;max-width:200px}.game-preview__title{font-size:24px;color:#fff;font-weight:700;margin:20px auto;background:linear-gradient(90deg,#fff0 0,rgb(0 0 0 / .3) 50%,#fff0);width:100%;text-align:center;padding:14px 0;font-family:inherit}.play-btn{display:inline-block;vertical-align:top}.play-btn__ctrl{overflow:hidden;-webkit-appearance:none;-moz-appearance:none;appearance:none;z-index:10;box-shadow:0 0 1rem 0 #fff;background:#ff3814;font-weight:700;color:#fff;font-size:22px;padding:0 32px;border-radius:16px;border:0;margin:0;cursor:pointer;-webkit-overflow-scrolling:touch;transition:box-shadow .15s,background-color .15s,transform .1s,opacity .1s}.play-btn__ctrl[disabled=disabled]{opacity:.5}.play-btn__ctrl:hover{animation:pulse-glow 1s ease-in-out infinite;box-shadow:0 0 2rem 0 #fff,0 8px 25px rgba(255,56,20,.5)}.play-btn__ctrl:active{transform:scale(.95);animation:none}@keyframes pulse-glow{0%,100%{transform:scale(1);box-shadow:0 0 1rem 0 #fff}50%{transform:scale(1.08);box-shadow:0 0 2.5rem 0 #fff,0 8px 30px rgba(255,56,20,.6)}}.play-btn__ctrl:before{content:"";position:absolute;height:30px;left:50%;width:50px;margin-left:-25px;top:45px;z-index:0;border-radius:10px;background-color:#fff}.close_mobile_box{align-items:center;background:#fff;border-radius:0 16px 16px 0;box-shadow:0 2px 12px 4px #5d6b8414,0 23px 9px 0 #5d6b8408,0 13px 8px 0 #5d6b8417,0 6px 6px 0 #5d6b8426,0 1px 3px 0 #5d6b842e;display:flex;height:46px;padding:0 7px 0 0;overflow:hidden;display:flex;justify-content:center;position:fixed;top:24px;left:0;color:#009cff;z-index:999;border-top:2px solid #fff;border-bottom:2px solid #fff;border-right:2px solid #fff}.game-iframe,.game__video{height:100%;top:0;width:100%}.close_mobile_box svg{display:inline-block;vertical-align:middle;fill:currentColor;font-size:0}.game-frame,.game-frame iframe{width:100%}.game-iframe{position:absolute;bottom:0;left:0;right:0}.game__preview{position:absolute;inset:0;cursor:pointer}.game__preview::before{content:"";position:absolute;inset:0;z-index:2;background:url("/themes/driftbossgame.io_v3/resources/images/pattern.svg") 0 0/3.125rem 3.125rem;mix-blend-mode:soft-light}.game__video{position:absolute;left:0;-o-object-fit:cover;object-fit:cover;-o-object-position:bottom center;object-position:bottom center;z-index:1}.frame_fix_mobile{position:fixed!important;left:0;background:#fff;z-index:9999;top:0;bottom:0;min-height:100vh;height:100vh;box-shadow:unset;border-radius:unset;width:100vw}.frame_fix_mobile .game-preview{height:100%!important;width:100%!important}</style><script data-cfasync="false">const gameIsMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
 (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent));
 let isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
 window._isMobile = (gameIsMobile || isTouchDevice) && window.matchMedia('(max-width: 768px)').matches;<\/script><!-- Preroll Configuration --><script data-cfasync="false">window.PrerollConfig = {
 enabled: false,
 type: ""
 };<\/script><div class="game-preview" id="game"><div class="game-preview-bgi" style="background-image: url('/cache/data/image/drift-boss-2-m150x150.webp')"></div><div class="game-preview__content"><div class="game-preview__logo"><img src="/cache/data/image/drift-boss-2-m150x150.webp" alt="Play Drift Boss now!"></div><div class="game-preview__title">Drift Boss</div><div class="game-preview__run"><div class="play-btn"><button id="show-embed" style="display: inline-block" data-width="800" data-height="600" data-iframe="https://gamecollections.me/game/owner/drift-boss-gm/" type="button" class="play-btn__ctrl">Play</button><div id="loader_game_iframe" style="display:none"></div></div></div></div></div><div id="game-code" class="game-frame" data-id="1" style="display: none;"><iframe class="game-iframe" id="game-area" src="about:blank" width="800" height="600" allow="autoplay; fullscreen; camera; focus-without-user-activation *; monetization; gamepad; keyboard-map *; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope; display-capture" sandbox="allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-presentation allow-scripts allow-same-origin allow-downloads" "="" scrolling=" none" frameborder="0" allowfullscreen=""></iframe></div><div id="game-code-mobile" class="game-frame" style="display: none;" data-id="1"><iframe class="game-iframe" id="game-area-mobile" src="about:blank" width="800" height="600" allow="autoplay; fullscreen; camera; focus-without-user-activation *; monetization; gamepad; keyboard-map *; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope; display-capture" sandbox="allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-presentation allow-scripts allow-same-origin allow-downloads" "="" scrolling=" none" frameborder="0" allowfullscreen=""></iframe></div><script data-cfasync="false">
 var isNewWindow = false;
 var hasVideoPreview = false;
 var isFullscreenMode = false;
 
 // Helper function to check if currently in fullscreen
 function isCurrentlyFullscreen() {
 return !!(document.fullscreenElement || 
 document.webkitFullscreenElement || 
 document.mozFullScreenElement || 
 document.msFullscreenElement);
 }<\/script><script data-cfasync="false">// ============ PREROLL HANDLED BY AdManager.preroll ============
 // PrerollConfig is set above, ads.js PrerollManager will handle initialization
 // loadGameIframe must be defined before PrerollManager.init() runs

 function loadGameIframe() {
 console.log("🎯 Starting loadGameIframe...");

 // Get the iframe data from the element with id "show-embed"
 const showEmbed = document.getElementById("show-embed");
 const link_iframe = showEmbed.getAttribute('data-iframe');
 const width = showEmbed.getAttribute('data-width');
 const height = showEmbed.getAttribute('data-height');

 // Construct the iframe HTML string
 const html = '<iframe class="game-iframe" id="game-area" src="' +
 link_iframe + '" width="' + width + '" height="' + height + '"' +
 'allow="autoplay; fullscreen; camera; focus-without-user-activation *; monetization; gamepad; keyboard-map *; xr-spatial-tracking; clipboard-write; web-share; accelerometer; magnetometer; gyroscope; display-capture"' +
 'sandbox="allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-presentation allow-scripts allow-same-origin allow-downloads"' +
 '" scrolling="none" frameborder="0" allowfullscreen></iframe>';

 if (window._isMobile) {
 // Mobile handling
 const gameCode = document.getElementById("game-code");
 if (gameCode) {
 gameCode.style.display = 'none';
 }
 document.body.classList.add("isFullscreen");

 document.querySelectorAll(".game_area_frame").forEach(function(el) {
 el.classList.add("frame_fix_mobile");
 });
 document.querySelectorAll(".close_mobile_box").forEach(function(el) {
 el.classList.remove("hide");
 });

 const gameCodeMobile = document.getElementById("game-code-mobile");
 if (gameCodeMobile) {
 const iframe = gameCodeMobile.querySelector("iframe")
 if (iframe) {
 iframe.src = link_iframe;
 gameCodeMobile.style.display = 'block';
 console.log("🖥️ Desktop iframe inserted");

 // Setup monitoring for desktop
 setupEnhancedIframeMonitoring();
 }
 }

 document.querySelectorAll(".game-preview").forEach(function(el) {
 el.style.display = 'none';
 });
 } else {
 // Desktop handling
 const gameCodeMobile = document.getElementById("game-code-mobile");
 if (gameCodeMobile) {
 gameCodeMobile.style.display = 'none';
 }
 document.body.classList.remove("isFullscreen");

 document.querySelectorAll(".game_area_frame").forEach(function(el) {
 el.classList.remove("frame_fix_mobile");
 });
 document.querySelectorAll(".close_mobile_box").forEach(function(el) {
 el.classList.add("hide");
 });

 const gameCode = document.getElementById("game-code");
 if (gameCode) {
 const iframe = gameCode.querySelector("iframe");
 if (iframe) {
 iframe.src = link_iframe;
 gameCode.style.display = 'block';
 console.log("🖥️ Desktop iframe inserted");

 // Setup monitoring for desktop
 setupEnhancedIframeMonitoring();
 } else {
 console.error("No iframe found within game-code element.");
 }
 }

 document.querySelectorAll(".game-preview").forEach(function(el) {
 el.style.display = 'none';
 });
 }

 // Handle mobile navigation
 const mobileNav = document.getElementById("mobile-nav");
 if (mobileNav) {
 mobileNav.addEventListener('click', function() {
 document.body.classList.remove("isFullscreen");
 document.querySelectorAll(".game_area_frame").forEach(function(el) {
 el.classList.remove("frame_fix_mobile");
 });
 document.querySelectorAll(".close_mobile_box").forEach(function(el) {
 el.classList.add("hide");
 });
 document.querySelectorAll(".game-preview").forEach(function(el) {
 el.style.display = 'block';
 });
 const gameCodeMobile = document.getElementById("game-code-mobile");
 if (gameCodeMobile) {
 gameCodeMobile.style.display = 'none';
 }
 });
 }

 // Check if fullscreen mode is enabled and trigger fullscreen (for mobile auto-load case)
 if (isFullscreenMode && !isCurrentlyFullscreen() && typeof open_fullscreen === 'function' && window._isMobile) {
 console.log('📱 Mobile: Triggering fullscreen after game load');
 setTimeout(() => {
 open_fullscreen();
 }, 200);
 } else if (isFullscreenMode && isCurrentlyFullscreen() && window._isMobile) {
 console.log('✅ Mobile: Already in fullscreen mode - game loaded directly');
 }
 }

 // Enhanced iframe monitoring with detailed logging
 function setupEnhancedIframeMonitoring() {
 console.log("🔍 Setting up enhanced iframe monitoring...");

 // Wait for iframe to be added to DOM
 setTimeout(() => {
 const gameIframe = document.getElementById("game-area");
 if (gameIframe) {
 console.log("✅ Dynamic iframe detected:", gameIframe.src);

 // Global flag to track iframe state
 window.gameIframeState = {
 loaded: false,
 ready: false,
 src: gameIframe.src
 };

 // Add load event listener
 gameIframe.addEventListener('load', function() {
 console.log('🎯 Dynamic iframe LOAD event fired');
 console.log(' - Source:', this.src);
 console.log(' - Dimensions:', this.offsetWidth, 'x', this.offsetHeight);

 window.gameIframeState.loaded = true;

 if (this.src && this.src !== 'about:blank') {
 window.gameIframeState.src = this.src;
 }

 // Wait for content to render then mark as ready
 setTimeout(() => {
 window.gameIframeState.ready = true;
 console.log('🚀 Dynamic iframe marked as READY for capture');

 // Dispatch custom event
 window.dispatchEvent(new CustomEvent('iframeContentReady', {
 detail: {
 iframe: this,
 src: this.src,
 timestamp: Date.now()
 }
 }));
 }, 3000); // Wait 3 seconds for content to fully render
 });

 // Add error event listener
 gameIframe.addEventListener('error', function() {
 console.error('❌ Dynamic iframe failed to load');
 window.gameIframeState.loaded = false;
 window.gameIframeState.ready = false;
 });

 // Monitor iframe src changes
 let lastSrc = gameIframe.src;
 const srcMonitor = setInterval(() => {
 if (gameIframe.src !== lastSrc) {
 console.log('🔄 Iframe src changed:', gameIframe.src);
 lastSrc = gameIframe.src;
 window.gameIframeState.src = gameIframe.src;
 window.gameIframeState.ready = false; // Reset ready state on src change

 // Wait again for new content
 setTimeout(() => {
 window.gameIframeState.ready = true;
 console.log('🔄 Iframe ready after src change');
 window.dispatchEvent(new CustomEvent('iframeContentReady', {
 detail: {
 iframe: gameIframe,
 src: gameIframe.src,
 timestamp: Date.now()
 }
 }));
 }, 3000);
 }
 }, 1000);

 // Clear monitor after 60 seconds
 setTimeout(() => clearInterval(srcMonitor), 60000);

 } else {
 console.error("❌ Game iframe not found after insertion");
 }
 }, 200); // Slightly longer delay to ensure DOM update
 }

 // Handle fullscreen exit to restore preview state
 function handleFullscreenExit() {
 if (isFullscreenMode) {
 console.log("🔙 Exited fullscreen - restoring preview state");
 
 // Show game preview again
 document.querySelectorAll(".game-preview").forEach(function(el) {
 el.style.display = 'block';
 });
 
 // Hide game iframes
 const gameCode = document.getElementById("game-code");
 if (gameCode) {
 gameCode.style.display = 'none';
 // Optional: Stop iframe by clearing src
 const iframe = gameCode.querySelector("iframe");
 if (iframe) {
 iframe.src = 'about:blank';
 }
 }
 
 const gameCodeMobile = document.getElementById("game-code-mobile");
 if (gameCodeMobile) {
 gameCodeMobile.style.display = 'none';
 const iframe = gameCodeMobile.querySelector("iframe");
 if (iframe) {
 iframe.src = 'about:blank';
 }
 }
 
 // Show preview button again
 const prerollButton = document.querySelector("#show-embed");
 const loading_iframe = document.querySelector("#loader_game_iframe");
 if (prerollButton) {
 prerollButton.style.display = 'inline-block';
 }
 if (loading_iframe) {
 loading_iframe.style.display = 'none';
 }
 
 console.log("✅ Preview state restored");
 }
 }

 // Listen to fullscreen change events across all browsers
 document.addEventListener('fullscreenchange', function() {
 if (!document.fullscreenElement) {
 handleFullscreenExit();
 }
 });
 
 document.addEventListener('webkitfullscreenchange', function() {
 if (!document.webkitFullscreenElement) {
 handleFullscreenExit();
 }
 });
 
 document.addEventListener('mozfullscreenchange', function() {
 if (!document.mozFullScreenElement) {
 handleFullscreenExit();
 }
 });
 
 document.addEventListener('MSFullscreenChange', function() {
 if (!document.msFullscreenElement) {
 handleFullscreenExit();
 }
 });

 // ✅ Fallback: If preroll not enabled, show play button immediately
 (function() {
 var config = window.PrerollConfig;
 // No preroll config or preroll disabled → show button now, no waiting
 if (!config || !config.enabled) {
 var btn = document.getElementById("show-embed");
 var loader = document.getElementById("loader_game_iframe");
 if (btn) btn.style.display = 'inline-block';
 if (loader) loader.style.display = 'none';
 btn.addEventListener('click', function() {
 if (typeof loadGameIframe === 'function') {
 loadGameIframe();
 }
 });
 return;
 }

 // Preroll enabled but ads.js may not load → fallback after 2s
 var fallbackTimer = setTimeout(function() {
 if (window.AdManager && window.AdManager.preroll && window.AdManager.preroll.initialized) {
 return;
 }
 console.log("⚠️ AdManager not available - showing play button directly");
 var btn = document.getElementById("show-embed");
 var loader = document.getElementById("loader_game_iframe");
 if (btn && btn.style.display === 'none') {
 btn.style.display = 'inline-block';
 if (loader) loader.style.display = 'none';
 btn.addEventListener('click', function() {
 if (typeof loadGameIframe === 'function') {
 loadGameIframe();
 }
 });
 }
 }, 2000);

 var checkAds = setInterval(function() {
 var am = window.AdManager;
 if (am && am.preroll) {
 // If AdManager loaded but init hasn't run yet, call it now
 if (!am.preroll.initialized) {
 am.preroll.init();
 }
 if (am.preroll.initialized) {
 clearTimeout(fallbackTimer);
 clearInterval(checkAds);
 }
 }
 }, 200);
 setTimeout(function() { clearInterval(checkAds); }, 6000);
 })();<\/script></div>` },
    { label: "ULTRAKILL", imgUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/4/48/Ultrakill_cover.png/250px-Ultrakill_cover.png", code: `<!DOCTYPE html>
<html lang="en-us">

<head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/web-port@master/ultrakill/">
    <meta charset="utf-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>Unity WebGL Player | ULTRAKILL</title>
    <style>
        html,
        body {
            margin: 0;
            padding: 0;
            overflow: hidden;
            height: 100%;
            width: 100%;
        }

        #unity-container {
            width: 100%;
            height: 100%;
            position: fixed;
            top: 0;
            left: 0;
        }
    </style>
</head>

<body style="text-align: center; padding: 0; border: 0; margin: 0;">
    <div id='loading-text' style="color: black; font-family: cursive; font-size: 48px; text-align: center; margin-top: 20px;">LOADING...</div>
    <canvas id="unity-canvas" tabindex="-1" hidden></canvas>
    <script src="Build/ultrakill.loader.js"><\/script>
    <script>
        var canvas = document.querySelector("#unity-canvas");
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
            // Mobile device style: fill the whole browser client area with the game canvas:
            var meta = document.createElement('meta');
            meta.name = 'viewport';
            meta.content = 'width=device-width, height=device-height, initial-scale=1.0, user-scalable=no, shrink-to-fit=yes';
            document.getElementsByTagName('head')[0].appendChild(meta);
            canvas.style.width = "100%";
            canvas.style.height = "100%";
            canvas.style.position = "fixed";
            document.body.style.textAlign = "left";
        } else {
            function resizeCanvas() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                canvas.style.width = window.innerWidth + "px";
                canvas.style.height = window.innerHeight + "px";
            }
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);
        }

        function mergeFiles(fileParts) {
            return new Promise((resolve, reject) => {
                let buffers = [];

                function fetchPart(index) {
                    if (index >= fileParts.length) {
                        let mergedBlob = new Blob(buffers);
                        let mergedFileUrl = URL.createObjectURL(mergedBlob);
                        resolve(mergedFileUrl);
                        return;
                    }
                    fetch(fileParts[index]).then((response) => response.arrayBuffer()).then((data) => {
                        buffers.push(data);
                        fetchPart(index + 1);
                    }).catch(reject);
                }
                fetchPart(0);
            });
        }

        function getParts(file, start, end) {
            let parts = [];
            for (let i = start; i <= end; i++) {
                parts.push(file + ".part" + i);
            }
            return parts;
        }
        Promise.all([
            mergeFiles(getParts("Build/ultrakill.data.unityweb", 1, 4)),
            mergeFiles(getParts("Build/ultrakill.wasm.unityweb", 1, 2))
        ]).then(([dataUrl, wasmurl]) => {
            document.querySelector("#unity-canvas").hidden = false;
            createUnityInstance(document.querySelector("#unity-canvas"), {
                dataUrl: dataUrl,
                frameworkUrl: "Build/ultrakill.framework.js.unityweb",
                codeUrl: wasmurl,
                streamingAssetsUrl: "StreamingAssets",
                companyName: "Hakita and Cake Logic",
                productName: "ULTRAKILL",
                productVersion: "1.4",
                // matchWebGLToCanvasSize: false, // Uncomment this to separately control WebGL canvas render size and DOM element size.
                // devicePixelRatio: 1, // Uncomment this to override low DPI rendering on high DPI displays.
            }).then((e) => {
                document.querySelector("#loading-text").remove();
            });
        });
    <\/script>
</body>
</html>` },
    { label: "Bad Piggies", imgUrl: "https://i.ytimg.com/vi/YsCpDaSooWA/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFsgZShWMA8=&rs=AOn4CLBmTdX3b7IhYBXenHpRUZkFw3VBgw", code: `<!DOCTYPE html>
<html lang="en-us">

<head>
	<base href="https://cdn.jsdelivr.net/gh/67-Factory/web-ports@main/badpiggies/">
	<meta charset="utf-8">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Unity WebGL Player | Bad Piggies</title>
	<link rel="shortcut icon" href="TemplateData/favicon.ico">
	<link rel="stylesheet" href="TemplateData/style.css">
	<script src="TemplateData/UnityProgress.js"><\/script>
	<script src="Build/UnityLoader.js"><\/script>
	<style>
		html, body {
			margin: 0;
			padding: 0;
			width: 100%;
			height: 100%;
			overflow: hidden;
		}

		.webgl-content {
			width: 100%;
			height: 100%;
		}

		#gameContainer {
			width: 100vw;
			height: 100vh;
		}
	</style>
	<script>
		var gameInstance = UnityLoader.instantiate("gameContainer", "Build/Bad Piggies.json", {
			onProgress: UnityProgress
		});
	<\/script>
</head>

<body style="background-color:black;">
	<div class="webgl-content">
		<div id="gameContainer"></div>
	</div>
</body>

</html>` },
    { label: "Retro Bowl", imgUrl: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=314,height=314,fit=cover,f=auto/ee9ca3764ef4289a48a1ebf457ef605441ed1f35a0f2eb12707a70d609e53686/retro-bowl-logo.png", code: `<!DOCTYPE html>
<html lang="en">
  <head> 
    <base href="https://cdn.jsdelivr.net/gh/selenite-cc/selenite-old@9c743188888af0986c8c7b293dbac8f9e421a4ee/retrobowl/">
 <link rel="icon" type="image/x-icon" href="retrobowl.ico" />
 <script src="/js/all.js"><\/script>

    <!-- Generated by GameMaker:Studio http://www.yoyogames.com/gamemaker/studio -->
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta http-equiv="pragma" content="no-cache" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
    />
    <meta
      name="apple-mobile-web-app-status-bar-style"
      content="black-translucent"
    />
    <meta charset="utf-8" />

    <!-- Set the title bar of the page -->
    <title>Retro Bowl</title>

    <!-- Set the background colour of the document -->
    <style>
      body {
        background: #000;
        color: #cccccc;
        margin: 0px;
        padding: 0px;
        border: 0px;
      }
      canvas {
        image-rendering: optimizeSpeed;
        -webkit-interpolation-mode: nearest-neighbor;
        -ms-touch-action: none;
        margin: 0px;
        padding: 0px;
        border: 0px;
      }
      :-webkit-full-screen #canvas {
        width: 100%;
        height: 100%;
      }
      div.gm4html5_div_class {
        margin: 0px;
        padding: 0px;
        border: 0px;
      }
      /* START - Login Dialog Box */
      div.gm4html5_login {
        padding: 20px;
        position: absolute;
        border: solid 2px #000000;
        background-color: #404040;
        color: #00ff00;
        border-radius: 15px;
        box-shadow: #101010 20px 20px 40px;
      }
      div.gm4html5_cancel_button {
        float: right;
      }
      div.gm4html5_login_button {
        float: left;
      }
      div.gm4html5_login_header {
        text-align: center;
      }
      /* END - Login Dialog Box */
      :-webkit-full-screen {
        width: 100%;
        height: 100%;
      }
    </style>
  </head>

  <body>
    <div class="gm4html5_div_class" id="gm4html5_div_id">
      <img
        src="html5game/splash.png"
        id="GM4HTML5_loadingscreen"
        alt="GameMaker:HTML5 loading screen"
        style="display: none"
      />
      <!-- Create the canvas element the game draws to -->
      <canvas id="canvas" width="960" height="540">
        <p>Your browser doesn't support HTML5 canvas.</p>
      </canvas>
    </div>

    <!-- Run the game code -->
    <script
      type="text/javascript"
      src="html5game/RetroBowl.js?WAEAC=1633155445"
    ><\/script>
    <script>
      window.onload = GameMaker_Init;
    <\/script>
  <script src="/html/settings/js/index.js"><\/script> 
   </body>
</html>` },
    { label: "Gunspin", imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRjjZUS9lrE1R8EGxTmqXUVN163A5tUOJNcQ&s", code: `<base href="https://cdn.jsdelivr.net/gh/bubbls/gunspin/">
<html lang="en-us">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>google.com</title>
    <link rel="shortcut icon" href="TemplateData/favicon.ico">
    <link rel="stylesheet" href="TemplateData/style.css">
    <script src="TemplateData/UnityProgress.js"><\/script>
    <script src="Build/UnityLoader.js"><\/script>
    <script>
      //var unityInstance = UnityLoader.instantiate("unityContainer", "Build/GunSpin WebGL FinalVersion.json", {onProgress: UnityProgress});
	  window.gameInstance = UnityLoader.instantiate("unityContainer", "Build/GunSpin%20WebGL%20FinalVersion.json");
    <\/script>
	<style>
		* { 
			margin: 0; padding: 0; 
		} 
		body { 
			background: black; 
		}
		div#unityContainer {
			margin: auto !important;
			position: absolute !important;
			left: 50%;
			top: 50%;
			-webkit-transform: translate(-50%, -50%);
			transform: translate(-50%, -50%);
			width: 720px; 
			height: 480px;
			width: 150vh !important;
			height: 100vh !important;
		}
		.footer {
		display:none 
		}
	</style>
  </head>
  <body style="overflow:hidden;">
    <div class="webgl-content">
      <div id="unityContainer"></div>
      <div class="footer">
        <div class="webgl-logo"></div>
        <div class="fullscreen" onclick="gameInstance.SetFullscreen(1)"></div>
        <div class="title">GunSpin</div>
      </div>
    </div>
  </body>
</html>` },
    { label: "FNAF", imgUrl: "https://play-lh.googleusercontent.com/myJ2kwywsCRglKkZuHBq6Aku9PX7HB75v-8KbnTK9JOPU6z0hpD9xtvjiTGqrn-e4eI", code: `<html><head><base target="_blank"><script id="gamemonetize-sdk">Couldn't find the requested file /sedk.js in testamalame/sef.<\/script></head><body><div id="container">
  <iframe id="fr" width="100%" height="100%" frameborder="0" allowfullscreen=""></iframe>
  <button class="play-button" type="button" onclick="PlayTo(this)">Play FNAF</button>
  <p id="unblocked-text">G+</p>
</div>

<style>
  .play-button { padding: 20px 40px; background: #000; color: #fff; border: 2px solid #4a148c; border-radius: 10px; font: bold 24px Comic Sans MS; cursor: pointer; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1001; }
  .play-button:hover { background: #4a148c; }
  .fullscreen-button { padding: 10px 15px; background: #000; color: #fff; border: 2px solid #4a148c; border-radius: 5px; font: bold 14px Arial; cursor: pointer; position: fixed; bottom: 20px; right: 20px; z-index: 1002; }
  .fullscreen-button:hover { background: #4a148c; }
  body, html { margin: 0; padding: 0; overflow: hidden; height: 100%; }
</style>

<script>
  // GameMonetize SDK Entegrasyonu
  window.SDK_OPTIONS = {
    gameId: "9km7avlf26r9se5gam8028uq4p6drmx1",
    onEvent: function (a) {
      switch (a.name) {
        case "SDK_GAME_PAUSE":
          console.log("Oyun duraklatıldı, reklam gösteriliyor...");
          break;
        case "SDK_GAME_START":
          console.log("Reklam bitti, oyun devam ediyor...");
          break;
        case "SDK_READY":
          console.log("SDK hazır.");
          break;
      }
    }
  };

  const DB_NAME = 'GameCacheDB';
  const STORE_NAME = 'GameFiles';
  const CACHE_DURATION = 90 * 24 * 60 * 60 * 1000; // 3 ay
  const FILE_URL = 'https://cdn.jsdelivr.net/gh/nihathatpsin/ohyes@main/five.xml';
  const SDK_URL = 'https://cdn.jsdelivr.net/gh/testamalame/sef@main/sedk.js';

  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        db.createObjectStore(STORE_NAME, { keyPath: 'url' });
      };
      request.onsuccess = (event) => resolve(event.target.result);
      request.onerror = (event) => reject(event.target.error);
    });
  }

  async function saveToCache(url, content) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put({ url: url, content: content, timestamp: Date.now() });
      request.onsuccess = () => resolve();
      request.onerror = () => reject(new Error('Cache error'));
    });
  }

  async function getFileFromCache(url) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(url);
      request.onsuccess = async (event) => {
        const data = event.target.result;
        if (data && (Date.now() - data.timestamp) < CACHE_DURATION) {
          resolve(data.content);
        } else {
          try {
            const response = await fetch(url);
            const text = await response.text();
            await saveToCache(url, text);
            resolve(text);
          } catch (err) {
            reject(err);
          }
        }
      };
      request.onerror = () => reject(new Error('DB error'));
    });
  }

  // SDK'yı cache üzerinden yükle
  async function loadSDK() {
    try {
      const sdkContent = await getFileFromCache(SDK_URL);
      const script = document.createElement('script');
      script.text = sdkContent;
      script.id = 'gamemonetize-sdk';
      document.head.appendChild(script);
    } catch (err) {
      console.error('SDK yükleme hatası:', err);
      // Cache başarısız olursa doğrudan ekle
      const script = document.createElement('script');
      script.id = 'gamemonetize-sdk';
      script.src = SDK_URL;
      document.head.appendChild(script);
    }
  }

  // SDK'yı hemen yükle
  loadSDK();

  // Reklamı ekrana tıklandığında çağır
  let isAdShown = false;
  function showAdOnClick() {
    if (!isAdShown && typeof sdk !== 'undefined' && typeof sdk.showBanner !== 'undefined') {
      sdk.showBanner();
      isAdShown = true;
    }
  }

  function PlayTo(button) {
    const iframe = document.getElementById("fr");
    getFileFromCache(FILE_URL).then((text) => {
      iframe.contentDocument.open();
      iframe.contentDocument.write(text);
      iframe.contentDocument.close();
      iframe.style.display = "block";
      button.style.display = "none";

      iframe.contentWindow.document.addEventListener('pointerdown', showAdOnClick);
      iframe.contentWindow.document.addEventListener('touchstart', showAdOnClick);
    }).catch((err) => {
      console.error('Error:', err);
      alert('Oyun yüklenemedi.');
    });
  }

  function openFullscreen() {
    getFileFromCache(FILE_URL).then((text) => {
      const newWindow = window.open("", "_blank");
      if (newWindow) {
        newWindow.document.open();
        newWindow.document.write(text);
        newWindow.document.close();

        newWindow.document.addEventListener('pointerdown', showAdOnClick);
        newWindow.document.addEventListener('touchstart', showAdOnClick);
      } else {
        alert('Tam ekran açılamadı.');
      }
    }).catch((err) => {
      console.error('Error:', err);
      alert('Tam ekran yüklenemedi.');
    });
  }
<\/script></body></html>` },
    { label: "Granny", imgUrl: "https://play-lh.googleusercontent.com/P8BbkQ6m0eCYYAx2tXTESBiIDQ2RESsSQp6oD8ZAP35rmEjmaXHMboYT6P807sAnfcuskKTdYbTyH5R0GCFk8Q", code: `<html><head><base target="_blank"></head><body><div id="container">
  <iframe id="fr" width="100%" height="100%" frameborder="0" allowfullscreen=""></iframe>
  <button class="play-button" type="button" onclick="PlayTo(this)">Play Granny</button>
  <p id="unblocked-text">G+</p>
  
</div>

<style>
  .play-button { padding: 20px 40px; background: #000; color: #fff; border: 2px solid #4a148c; border-radius: 10px; font: bold 24px Comic Sans MS; cursor: pointer; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 1001; }
  .play-button:hover { background: #4a148c; }
  .fullscreen-button { padding: 10px 15px; background: #000; color: #fff; border: 2px solid #4a148c; border-radius: 5px; font: bold 14px Comic Sans MS; cursor: pointer; position: fixed; bottom: 20px; right: 20px; z-index: 1002; }
  .fullscreen-button:hover { background: #4a148c; }
  body, html { margin: 0; padding: 0; overflow: hidden; height: 100%; }
</style>

<script>
  const DB_NAME = 'GameCacheDB';
  const STORE_NAME = 'GameFiles';
  const CACHE_DURATION = 90 * 24 * 60 * 60 * 1000; // 3 ay
  const FILE_URL = 'https://cdn.jsdelivr.net/gh/ftbaldana/qwez@32b0c0f/1.xml';

  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        db.createObjectStore(STORE_NAME, { keyPath: 'url' });
      };
      request.onsuccess = (event) => resolve(event.target.result);
      request.onerror = (event) => reject(event.target.error);
    });
  }

  async function saveToCache(url, content) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put({ url: url, content: content, timestamp: Date.now() });
      request.onsuccess = () => resolve();
      request.onerror = () => reject(new Error('Cache error'));
    });
  }

  async function getFileFromCache(url) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(url);
      request.onsuccess = async (event) => {
        const data = event.target.result;
        if (data && (Date.now() - data.timestamp) < CACHE_DURATION) {
          resolve(data.content);
        } else {
          try {
            const response = await fetch(url);
            const text = await response.text();
            await saveToCache(url, text);
            resolve(text);
          } catch (err) {
            reject(err);
          }
        }
      };
      request.onerror = () => reject(new Error('DB error'));
    });
  }

  function PlayTo(button) {
    const iframe = document.getElementById("fr");
    getFileFromCache(FILE_URL).then((text) => {
      iframe.contentDocument.open();
      iframe.contentDocument.write(text);
      iframe.contentDocument.close();
      iframe.style.display = "block";
      button.style.display = "none";
    }).catch((err) => {
      console.error('Error:', err);
      alert('Oyun yüklenemedi.');
    });
  }

  function openFullscreen() {
    getFileFromCache(FILE_URL).then((text) => {
      const newWindow = window.open("", "_blank");
      if (newWindow) {
        newWindow.document.open();
        newWindow.document.write(text);
        newWindow.document.close();
      } else {
        alert('Tam ekran açılamadı.');
      }
    }).catch((err) => {
      console.error('Error:', err);
      alert('Tam ekran yüklenemedi.');
    });
  }
<\/script></body></html>` }

];


/* =========================================================
   AUTOMATICALLY CREATE GAME BUTTONS
   ========================================================= */

const gamesGrid = document.getElementById("games-grid");

GameDataConfig.forEach((game, index) => {

    const button = document.createElement("button");

    button.className = "game-button";

    button.innerHTML = `
        <img
            class="game-image"
            src="${game.image}"
            alt="${game.label}"
        >

        <span class="game-name">
            ${game.label}
        </span>
    `;

    button.onclick = function() {
        launchGame(index);
    };

    gamesGrid.appendChild(button);

});


/* =========================================================
   LAUNCH GAME
   ========================================================= */

function launchGame(index) {

    const game = GameDataConfig[index];

    const gamesMenu = document.getElementById("games-menu");
    const gameScreen = document.getElementById("game-screen");
    const gameArea = document.getElementById("game-area");

    gamesMenu.style.display = "none";
    gameScreen.classList.add("active");

    if (!window.savedGameFrames) {
        window.savedGameFrames = {};
    }

    if (!window.savedGameFrames[index]) {
        const frame = document.createElement("iframe");

        frame.className = "game-frame";
        frame.srcdoc = game.code;

        gameArea.appendChild(frame);

        window.savedGameFrames[index] = frame;
    }

    // Hide and mute every game that isn't selected.
    Object.keys(window.savedGameFrames).forEach(function(key) {
        const frame = window.savedGameFrames[key];
        const isSelected = Number(key) === index;

        frame.style.display = isSelected ? "block" : "none";

        muteGameFrame(frame, !isSelected);
    });
}

/* =========================================================
   RETURN TO GAME MENU
   ========================================================= */

function returnToGames() {

    const gameScreen = document.getElementById("game-screen");
    const gamesMenu = document.getElementById("games-menu");

    gameScreen.classList.remove("active");
    gamesMenu.style.display = "block";

    // Mute all games while the player is in the menu.
    if (window.savedGameFrames) {
        Object.values(window.savedGameFrames).forEach(function(frame) {
            muteGameFrame(frame, true);
        });
    }
}

/*==========================================================
  MUTE GAME
  ==========================================================*/
  
function muteGameFrame(frame, shouldMute) {
    // Mute audio from HTML media elements inside the iframe.
    try {
        const doc = frame.contentDocument;

        if (doc) {
            doc.querySelectorAll("audio, video").forEach(function(media) {
                media.muted = shouldMute;
            });
        }
    } catch (error) {
        // Some games don't allow their iframe to be inspected.
    }
}

/* =========================================================
   MOVIE MENU SCRIPT
   ========================================================= */

        const modal = document.getElementById('popupModal');
        const iframe = document.getElementById('modalIframe');
        const modalTitle = document.getElementById('modalTitle');
        const closeBtn = document.getElementById('closeModal');
        const movieButtons = document.querySelectorAll('.movie-btn');

        // Open popup and set source
        movieButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetUrl = button.getAttribute('data-url');
                const targetTitle = button.getAttribute('data-title');
                
                modalTitle.textContent = targetTitle;
                iframe.src = targetUrl;
                modal.classList.add('active');
            });
        });

        // Close popup function
        function closeModal() {
            modal.classList.remove('active');
            // Clear iframe src to stop videos/audio playing in background after close
            iframe.src = ''; 
        }

        closeBtn.addEventListener('click', closeModal);

        // Close if clicking outside the modal box
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // =========================
        // SITE COLOR
        // =========================

        const colorPicker = document.getElementById("colorPicker");
    
        colorPicker.addEventListener("input", function() {

            const selectedColor = colorPicker.value;

            document.documentElement.style.setProperty(
                "--accent-color",
                selectedColor
            );

        });
        
// =========================================================
// UNIVERSAL BACKGROUND SYSTEM
// =========================================================

const canvas = document.getElementById("backgroundCanvas");
const ctx = canvas.getContext("2d");

let animationFrameId = null;

function getAccentColor() {
    return getComputedStyle(document.documentElement)
        .getPropertyValue("--accent-color")
        .trim();
}

let mouse = {
    x: null,
    y: null
};


// =========================================================
// CANVAS SIZE
// =========================================================

function resizeBackgroundCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeBackgroundCanvas);

resizeBackgroundCanvas();


// =========================================================
// MOUSE POSITION
// =========================================================

window.addEventListener("mousemove", function(event) {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

window.addEventListener("mouseleave", function() {

    mouse.x = null;
    mouse.y = null;

});


// =========================================================
// STOP CURRENT BACKGROUND
// =========================================================

function stopBackground() {

    if (animationFrameId !== null) {

        cancelAnimationFrame(animationFrameId);

        animationFrameId = null;

    }

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}


// =========================================================
// INTERSTELLAR
// =========================================================

const PARTICLE_COUNT = 600;
const MOUSE_RADIUS = 120;
const PUSH_STRENGTH = 0.5;
const FRICTION = 0.94;
const MAX_SIZE = 3;
const BASE_SPEED = 1.0;
const BOUNCE_DAMPING = -0.7;

let particles = [];

class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * MAX_SIZE + 1;

        this.vx = (Math.random() - 0.5) * BASE_SPEED;
        this.vy = (Math.random() - 0.5) * BASE_SPEED;

        this.baseVx = this.vx;
        this.baseVy = this.vy;

    }

    draw() {
        ctx.fillStyle = getAccentColor();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vx *= FRICTION;
        this.vy *= FRICTION;

        this.vx += (this.baseVx - this.vx) * 0.02;
        this.vy += (this.baseVy - this.vy) * 0.02;


        if (this.x - this.size < 0) {

            this.x = this.size;

            this.vx *= BOUNCE_DAMPING;
            this.baseVx *= -1;

        }

        else if (this.x + this.size > canvas.width) {

            this.x = canvas.width - this.size;

            this.vx *= BOUNCE_DAMPING;
            this.baseVx *= -1;

        }


        if (this.y - this.size < 0) {

            this.y = this.size;

            this.vy *= BOUNCE_DAMPING;
            this.baseVy *= -1;

        }

        else if (this.y + this.size > canvas.height) {

            this.y = canvas.height - this.size;

            this.vy *= BOUNCE_DAMPING;
            this.baseVy *= -1;

        }


        if (mouse.x !== null && mouse.y !== null) {

            let dx = this.x - mouse.x;
            let dy = this.y - mouse.y;

            let distance = Math.sqrt(
                dx * dx + dy * dy
            );

            if (distance < MOUSE_RADIUS && distance > 0) {

                let force =
                    (MOUSE_RADIUS - distance) /
                    MOUSE_RADIUS;

                this.vx +=
                    (dx / distance) *
                    force *
                    PUSH_STRENGTH;

                this.vy +=
                    (dy / distance) *
                    force *
                    PUSH_STRENGTH;

            }

        }

    }

}


function initParticles() {

    particles = [];

    for (
        let i = 0;
        i < PARTICLE_COUNT;
        i++
    ) {

        particles.push(
            new Particle()
        );

    }

}


function interstellarLoop() {

    ctx.fillStyle = "rgba(0, 0, 0, 1)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        particles[i].update();
        particles[i].draw();

    }


    animationFrameId =
        requestAnimationFrame(interstellarLoop);

}


// =========================================================
// CODEFALL
// =========================================================

const matrixChars =
    "ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎGxL1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const alphabet =
    matrixChars.split("");

const fontSize = 16;

let columns = 0;
let rainDrops = [];
let dropSpeeds = [];


function initMatrixRain() {

    columns =
        Math.ceil(canvas.width / fontSize);

    rainDrops = [];
    dropSpeeds = [];


    for (
        let x = 0;
        x < columns;
        x++
    ) {

        rainDrops[x] =
            Math.floor(
                Math.random() *
                -(canvas.height / fontSize)
            );

        dropSpeeds[x] =
            Math.floor(
                Math.random() * 2
            ) + 1;

    }

}


function drawMatrixRain() {

    ctx.fillStyle =
        "rgba(0, 0, 0, 0.06)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

ctx.fillStyle = getAccentColor();

    ctx.font =
        "bold " +
        fontSize +
        "px monospace";


    for (
        let i = 0;
        i < rainDrops.length;
        i++
    ) {

        const text =
            alphabet[
                Math.floor(
                    Math.random() *
                    alphabet.length
                )
            ];

        ctx.fillText(
            text,
            i * fontSize,
            rainDrops[i] * fontSize
        );


        rainDrops[i] +=
            dropSpeeds[i];


        if (
            rainDrops[i] * fontSize >
            canvas.height &&
            Math.random() > 0.95
        ) {

            rainDrops[i] =
                Math.floor(
                    Math.random() * -10
                );

            dropSpeeds[i] =
                Math.floor(
                    Math.random() * 2
                ) + 1;

        }

    }


    animationFrameId =
        requestAnimationFrame(drawMatrixRain);

}


// =========================================================
// WAVY
// =========================================================

let waveIncrement = 0;

const WAVE_SPACING = 35;

function adjustColorBrightness(hex, amount) {
    let color = hex.replace("#", "");

    let r = parseInt(color.substring(0, 2), 16);
    let g = parseInt(color.substring(2, 4), 16);
    let b = parseInt(color.substring(4, 6), 16);

    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));

    return "#" +
        r.toString(16).padStart(2, "0") +
        g.toString(16).padStart(2, "0") +
        b.toString(16).padStart(2, "0");
}

function getWavyPalette() {
    const accent = getAccentColor();

    return [
        adjustColorBrightness(accent, 60),
        adjustColorBrightness(accent, 40),
        adjustColorBrightness(accent, 20),
        accent,
        adjustColorBrightness(accent, -20),
        adjustColorBrightness(accent, -40),
        adjustColorBrightness(accent, -60),
        adjustColorBrightness(accent, -80),
        adjustColorBrightness(accent, -100)
    ];
}

function wavyLoop() {

    ctx.fillStyle =
        "rgba(0, 0, 0, 0.15)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    waveIncrement += 0.012;


    for (
        let baseBoxY = 0;
        baseBoxY <
        canvas.height + WAVE_SPACING;
        baseBoxY += WAVE_SPACING
    ) {

        ctx.beginPath();

        ctx.lineWidth = 1.2;


const wavyPalette = getWavyPalette();

let colorIndex = Math.floor(
    (baseBoxY / canvas.height) * wavyPalette.length
);

ctx.strokeStyle =
    wavyPalette[colorIndex % wavyPalette.length];


        let offsetPhase =
            waveIncrement +
            (baseBoxY * 0.005);


        for (
            let x = 0;
            x <= canvas.width;
            x += 15
        ) {

            let sineFormula =
                Math.sin(
                    x * 0.005 +
                    offsetPhase
                );


            let y =
                baseBoxY +
                sineFormula * 20;


            if (x === 0) {

                ctx.moveTo(x, y);

            }

            else {

                ctx.lineTo(x, y);

            }

        }

        ctx.stroke();

    }


    animationFrameId =
        requestAnimationFrame(wavyLoop);

}


// =========================================================
// CRYSTAL PLANE
// =========================================================

let crystalTime = 0;

const GRID_SIZE = 90;

function hexToRGB(hex) {
    hex = hex.replace("#", "");

    return {
        r: parseInt(hex.substring(0, 2), 16),
        g: parseInt(hex.substring(2, 4), 16),
        b: parseInt(hex.substring(4, 6), 16)
    };
}

function getCrystalPalette() {
    const accent = hexToRGB(getAccentColor());

    return [
        [
            Math.round(accent.r * 1.0),
            Math.round(accent.g * 1.0),
            Math.round(accent.b * 1.0)
        ],

        [
            Math.round(accent.r * 0.80),
            Math.round(accent.g * 0.80),
            Math.round(accent.b * 0.80)
        ],

        [
            Math.round(accent.r * 0.60),
            Math.round(accent.g * 0.60),
            Math.round(accent.b * 0.60)
        ],

        [
            Math.round(accent.r * 0.40),
            Math.round(accent.g * 0.40),
            Math.round(accent.b * 0.40)
        ],

        [
            Math.round(accent.r * 0.20),
            Math.round(accent.g * 0.20),
            Math.round(accent.b * 0.20)
        ]
    ];
}

let pointOffsets = [];
let triangleColors = [];


function initCrystalPlane() {

    pointOffsets = [];
    triangleColors = [];


    let cols =
        Math.ceil(
            canvas.width / GRID_SIZE
        ) + 3;

    let rows =
        Math.ceil(
            canvas.height / GRID_SIZE
        ) + 3;


    for (
        let r = 0;
        r < rows;
        r++
    ) {

        pointOffsets[r] = [];


        for (
            let c = 0;
            c < cols;
            c++
        ) {

            pointOffsets[r][c] = {

                skewX:
                    (Math.random() - 0.5) *
                    (GRID_SIZE * 0.65),

                skewY:
                    (Math.random() - 0.5) *
                    (GRID_SIZE * 0.65),

                speedX:
                    0.2 +
                    Math.random() * 0.8,

                speedY:
                    0.2 +
                    Math.random() * 0.8,

                phase:
                    Math.random() *
                    Math.PI * 2

            };

        }

    }


    for (
        let r = 0;
        r < rows;
        r++
    ) {

        triangleColors[r] = [];


        for (
            let c = 0;
            c < cols;
            c++
        ) {

            triangleColors[r][c] = {

                t1Val:
                    Math.random() * 5,

                t2Val:
                    Math.random() * 5,

                t1Speed:
                    0.005 +
                    Math.random() * 0.01,
    
                t2Speed:
                    0.005 +
                    Math.random() * 0.01

            };

        }

    }

}


function getInterpolatedColor(val) {
    const palette = getCrystalPalette();

    let len = palette.length;

    let index = Math.floor(val) % len;
    let nextIndex = (index + 1) % len;
    let fraction = val % 1;

    let c1 = palette[index];
    let c2 = palette[nextIndex];

    let r = Math.round(
        c1[0] + (c2[0] - c1[0]) * fraction
    );

    let g = Math.round(
        c1[1] + (c2[1] - c1[1]) * fraction
    );

    let b = Math.round(
        c1[2] + (c2[2] - c1[2]) * fraction
    );

    return "rgb(" + r + "," + g + "," + b + ")";
}

function crystalLoop() {

    ctx.fillStyle = "#000000";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    crystalTime += 0.004;


    let cols =
        Math.ceil(
            canvas.width / GRID_SIZE
        ) + 3;

    let rows =
        Math.ceil(
            canvas.height / GRID_SIZE
        ) + 3;


    if (
        pointOffsets.length < rows ||
        triangleColors.length < rows
    ) {

        initCrystalPlane();

    }


    let currentPoints = [];


    for (
        let r = 0;
        r < rows;
        r++
    ) {

        currentPoints[r] = [];


        for (
            let c = 0;
            c < cols;
            c++
        ) {

            let base =
                pointOffsets[r][c];


            let baseX =
                (c - 1) *
                GRID_SIZE +
                base.skewX;

            let baseY =
                (r - 1) *
                GRID_SIZE +
                base.skewY;


            let moveX =
                Math.sin(
                    crystalTime *
                    base.speedX +
                    base.phase
                ) *
                (GRID_SIZE * 0.22);


            let moveY =
                Math.cos(
                    crystalTime *
                    base.speedY +
                    base.phase
                ) *
                (GRID_SIZE * 0.22);


            currentPoints[r][c] = {

                x: baseX + moveX,

                y: baseY + moveY

            };

        }

    }


    for (
        let r = 0;
        r < rows - 1;
        r++
    ) {

        for (
            let c = 0;
            c < cols - 1;
            c++
        ) {

            let p1 =
                currentPoints[r][c];

            let p2 =
                currentPoints[r][c + 1];

            let p3 =
                currentPoints[r + 1][c];

            let p4 =
                currentPoints[r + 1][c + 1];


            let colData =
                triangleColors[r][c];


            colData.t1Val +=
                colData.t1Speed;

            colData.t2Val +=
                colData.t2Speed;


            ctx.fillStyle =
                getInterpolatedColor(
                    colData.t1Val
                );


            ctx.beginPath();

            ctx.moveTo(
                p1.x,
                p1.y
            );

            ctx.lineTo(
                p2.x,
                p2.y
            );

            ctx.lineTo(
                p3.x,
                p3.y
            );

            ctx.closePath();

            ctx.fill();


            ctx.fillStyle =
                getInterpolatedColor(
                    colData.t2Val
                );


            ctx.beginPath();

            ctx.moveTo(
                p2.x,
                p2.y
            );

            ctx.lineTo(
                p4.x,
                p4.y
            );

            ctx.lineTo(
                p3.x,
                p3.y
            );

            ctx.closePath();

            ctx.fill();

        }

    }


    animationFrameId =
        requestAnimationFrame(crystalLoop);

}


// =========================================================
// BACKGROUND SWITCHER
// =========================================================

function setBackground(backgroundName) {

    stopBackground();


    if (backgroundName === "interstellar") {

        initParticles();

        interstellarLoop();

    }


    else if (backgroundName === "codefall") {

        initMatrixRain();

        drawMatrixRain();

    }


    else if (backgroundName === "wavy") {

        waveIncrement = 0;

        wavyLoop();

    }


    else if (backgroundName === "crystal") {

        crystalTime = 0;

        initCrystalPlane();

        crystalLoop();

    }

}


// =========================================================
// START DEFAULT BACKGROUND
// =========================================================

setBackground("interstellar");


// =========================
// TAB CLOAKING
// =========================

const defaultTabTitle = "V3";

const tabIcons = {
    v3: "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#171b25"/><text x="50" y="68" font-size="55" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">V3</text></svg>'
    ),

    game: "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="75" font-size="75" text-anchor="middle">🎮</text></svg>'
    ),

    globe: "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="75" font-size="75" text-anchor="middle">🌐</text></svg>'
    ),

    star: "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="75" font-size="75" text-anchor="middle">⭐</text></svg>'
    )
};

function setTabIcon(icon) {
    let favicon = document.querySelector("link[rel~='icon']");

    if (!favicon) {
        favicon = document.createElement("link");
        favicon.rel = "icon";
        document.head.appendChild(favicon);
    }

    favicon.href = tabIcons[icon] || tabIcons.v3;
}

function applyTabCloak() {
    const title = document.getElementById("tabTitle").value.trim();
    const icon = document.getElementById("tabIcon").value;

    if (!title) {
        document.getElementById("cloakStatus").textContent =
            "Please enter a tab title.";
        return;
    }

    document.title = title;
    setTabIcon(icon);

    localStorage.setItem("v3TabTitle", title);
    localStorage.setItem("v3TabIcon", icon);

    document.getElementById("cloakStatus").textContent =
        "Tab appearance updated!";
}

function resetTabCloak() {
    document.title = defaultTabTitle;
    setTabIcon("v3");

    localStorage.removeItem("v3TabTitle");
    localStorage.removeItem("v3TabIcon");

    document.getElementById("tabTitle").value = "";
    document.getElementById("tabIcon").value = "v3";

    document.getElementById("cloakStatus").textContent =
        "Default V3 appearance restored.";
}

// Load saved settings
window.addEventListener("DOMContentLoaded", function() {
    const savedTitle = localStorage.getItem("v3TabTitle");
    const savedIcon = localStorage.getItem("v3TabIcon");

    if (savedTitle) {
        document.title = savedTitle;
        document.getElementById("tabTitle").value = savedTitle;
    }

    if (savedIcon && tabIcons[savedIcon]) {
        setTabIcon(savedIcon);
        document.getElementById("tabIcon").value = savedIcon;
    }
});
