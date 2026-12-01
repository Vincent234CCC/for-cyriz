/* ==========================================================================
   rose3d.js  -  a small, dependency-free 3D bouquet of white roses (plain WebGL).
   No libraries and nothing to download: the bouquet is built from maths.
   script.js calls  RoseGL.create(canvas, options)  and start()/stop() it
   when the rose page is opened/closed, so it never drains the phone battery
   while she is on another page.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- tiny vector / matrix helpers ---------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function smooth(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  function mul(a, b) { // column-major 4x4: a * b
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      var s = 0;
      for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
    return o;
  }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }

  /* ---------- mesh builder ---------- */
  function Mesh() { this.pos = []; this.nor = []; this.col = []; this.idx = []; this.T = null; }

  /* fn(u,v) -> [x,y,z] for u,v in 0..1;  colorFn(u,v) -> [r,g,b].
     Normals come from the surface itself (finite differences). */
  Mesh.prototype.surface = function (fn0, nu, nv, colorFn) {
    var T = this.T;
    var fn = T ? function (u, v) { return T(fn0(u, v)); } : fn0;   // placed/tilted/scaled copy
    var base = this.pos.length / 3, e = 0.002, i, j;
    for (j = 0; j <= nv; j++) {
      for (i = 0; i <= nu; i++) {
        var u = i / nu, v = j / nv;
        var p = fn(u, v);
        var du = sub(fn(Math.min(1, u + e), v), fn(Math.max(0, u - e), v));
        var dv = sub(fn(u, Math.min(1, v + e)), fn(u, Math.max(0, v - e)));
        var n = cross(du, dv), len = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
        n = len < 1e-9 ? [0, 1, 0] : [n[0] / len, n[1] / len, n[2] / len];
        var c = colorFn(u, v);
        this.pos.push(p[0], p[1], p[2]);
        this.nor.push(n[0], n[1], n[2]);
        this.col.push(c[0], c[1], c[2]);
      }
    }
    for (j = 0; j < nv; j++) {
      for (i = 0; i < nu; i++) {
        var a = base + j * (nu + 1) + i, b = a + 1, c2 = a + nu + 1, d = c2 + 1;
        this.idx.push(a, c2, b, b, c2, d);
      }
    }
  };

  /* ---------- the bouquet ---------- */
  function norm(v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

  /* scale, then lean the rose by `tilt` towards direction `az`, then move it to `pos` */
  function placement(s, tilt, az, pos) {
    var ca = Math.cos(tilt), sa = Math.sin(tilt), cp = Math.cos(az), sp = Math.sin(az);
    return function (p) {
      var x = p[0] * s, y = p[1] * s, z = p[2] * s;
      var x1 = x * ca + y * sa, y1 = -x * sa + y * ca;
      return [pos[0] + x1 * cp - z * sp, pos[1] + y1, pos[2] + x1 * sp + z * cp];
    };
  }

  /* one white rose head, built along +y (petals spiral out from the centre) */
  function addHead(m, N) {
    var i;
    for (i = 0; i < N; i++) {
      (function (i) {
        var t = i / (N - 1);
        var phi = i * 2.39996;                       // golden angle: petals spiral outwards
        var open = Math.pow(t, 1.2);                 // 0 = tight bud centre, 1 = open outer petal
        var baseR = 0.05 + 0.27 * Math.pow(t, 0.85);
        var baseY = 0.10 - 0.36 * Math.pow(t, 1.3);
        var H = 0.58 + 0.34 * t;
        var span = 3.5 - 1.5 * open;                 // inner petals wrap further around
        m.surface(function (u, v) {
          var uu = u * 2 - 1;
          var ve = v * (1 - 0.30 * uu * uu);         // rounded top edge
          var wv = 0.5 + 0.5 * Math.sin(Math.min(1, v * 1.2) * Math.PI / 2);
          var th = phi + uu * span * 0.5 * wv;
          var r = baseR * (1 + 0.16 * Math.sin(Math.PI * ve))
                + open * 0.40 * Math.pow(ve, 2.0)
                - (1 - open) * baseR * 0.38 * Math.pow(ve, 2);
          r += open * 0.06 * uu * uu * ve * ve + open * 0.045 * Math.pow(ve, 4) * Math.cos(uu * Math.PI * 1.6);
          var y = baseY + H * ve * (1 - 0.18 * open * ve) - 0.06 * open * Math.pow(ve, 3);
          return [r * Math.cos(th), y, r * Math.sin(th)];
        // A dense fan of petals still reads smoothly at this resolution, with
        // less geometry to generate, upload, and shade on mobile devices.
        }, 14, 9, function (u, v) {
          var uu = Math.abs(u * 2 - 1);
          var ao = (0.86 + 0.14 * Math.pow(t, 0.6)) * (0.78 + 0.22 * smooth(0, 0.55, v));
          var edge = Math.pow(v, 2) * 0.6 + uu * uu * 0.25;
          var blush = 1 - smooth(0, 0.5, v);
          return [(0.97 + 0.03 * edge) * ao, (0.93 + 0.07 * edge - 0.04 * blush) * ao, (0.86 + 0.14 * edge - 0.03 * blush) * ao];
        });
      })(i);
    }
  }

  function addReceptacleAndSepals(m) {
    var green = function (u, v) { return [0.34 - 0.04 * v, 0.50 - 0.05 * v, 0.30]; };
    m.surface(function (u, v) {            // the little bulb under the flower
      var th = u * Math.PI * 2, y = -0.10 - 0.36 * v;
      var r = 0.045 + 0.26 * Math.pow(1 - v, 1.1);
      return [r * Math.cos(th), y, r * Math.sin(th)];
    }, 12, 5, green);
    for (var k = 0; k < 5; k++) {          // five pointed sepals
      (function (k) {
        var ang = k * Math.PI * 2 / 5 + 0.3;
        m.surface(function (u, v) {
          var uu = u * 2 - 1;
          var w = 0.34 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.04 + v * 0.8)), 0.8) * (1 - 0.6 * v);
          var th = ang + uu * w;
          var r = 0.26 + 0.52 * v - 0.12 * v * v;
          var y = -0.20 - 0.34 * Math.pow(v, 1.4);
          return [r * Math.cos(th), y, r * Math.sin(th)];
        }, 4, 6, function (u, v) { return [0.38 + 0.12 * v, 0.55 - 0.03 * v, 0.34]; });
      })(k);
    }
  }

  /* a round tube along any curve (stems) */
  var REF = norm([0.3, 0.1, 1]);
  function addTube(m, curve, rad, color, nv) {
    m.surface(function (u, v) {
      var c = curve(v), t = norm(sub(curve(Math.min(1, v + 0.01)), curve(Math.max(0, v - 0.01))));
      var a = norm(cross(t, REF)), b = cross(t, a), th = u * Math.PI * 2, r = rad(v);
      return [c[0] + (a[0] * Math.cos(th) + b[0] * Math.sin(th)) * r,
              c[1] + (a[1] * Math.cos(th) + b[1] * Math.sin(th)) * r,
              c[2] + (a[2] * Math.cos(th) + b[2] * Math.sin(th)) * r];
    }, 8, nv || 16, color);
  }
  function stemColor(u, v) { return [0.30 + 0.03 * Math.cos(u * 6.28), 0.46, 0.27]; }

  /* a long leaf that fans out from the tie point and rises between the roses */
  function addLeaf(m, A, psi, L, W, rise, droop) {
    var dx = Math.cos(psi), dz = Math.sin(psi);
    m.surface(function (u, v) {
      var uu = u * 2 - 1;
      var w = W * Math.pow(Math.sin(Math.PI * Math.min(1, 0.02 + v * 0.98)), 0.75) * (1 - 0.2 * v);
      var along = L * v;
      var lift = rise * Math.pow(v, 0.9) - droop * v * v * v;
      return [A[0] + dx * along - dz * uu * w, A[1] + lift + 0.4 * Math.abs(uu) * w, A[2] + dz * along + dx * uu * w];
    }, 6, 12, function (u, v) {
      var uu = Math.abs(u * 2 - 1), vein = 1 - smooth(0, 0.14, uu);
      return [0.30 + 0.10 * vein + 0.05 * v, 0.46 + 0.10 * vein + 0.04 * v, 0.27 + 0.04 * vein];
    });
  }

  /* brick-red ribbon band + bow where the stems are tied */
  function addRibbon(m, yTop, ringR) {
    var red = function (u, v) { var sh = 0.88 + 0.12 * Math.sin(u * 6.28 * 2); return [0.70 * sh, 0.22 * sh, 0.27 * sh]; };
    m.surface(function (u, v) {            // band around the stems
      var th = u * Math.PI * 2, y = yTop - 0.17 * v;
      var r = ringR + 0.012 * Math.sin(v * Math.PI);
      return [r * Math.cos(th), y, r * Math.sin(th)];
    }, 20, 3, red);

    var rz = ringR + 0.015, yk = yTop - 0.085, BK = 1.5;
    m.T = function (p) { return [p[0] * BK, yk + (p[1] - yk) * BK, rz + (p[2] - rz) * BK]; };   // bigger bow
    [-1, 1].forEach(function (side) {
      m.surface(function (u, v) {          // the two loops
        var t = u * Math.PI * 2, rot = side * 0.38;
        var ex = 0.17 * Math.cos(t), ey = 0.085 * Math.sin(t);
        var x = side * 0.19 + ex * Math.cos(rot) - ey * Math.sin(rot) * side;
        var y = yk + 0.035 + ex * Math.sin(rot) * side + ey * Math.cos(rot);
        return [x, y, rz + 0.03 + (v - 0.5) * 0.085 + 0.02 * Math.sin(t)];
      }, 18, 2, red);
      m.surface(function (u, v) {          // the two tails
        var cx = side * (0.04 + 0.17 * v * v + 0.03 * v), cy = yk - 0.04 - 0.58 * v;
        return [cx + (u - 0.5) * 0.085 * (1 - 0.15 * v), cy, rz + 0.02 + 0.035 * v + 0.012 * Math.sin(v * 7)];
      }, 2, 14, red);
    });
    m.surface(function (u, v) {            // knot
      var th = u * Math.PI * 2, ph = v * Math.PI, r = 0.07;
      return [r * Math.sin(ph) * Math.cos(th), yk + 0.035 + r * 0.85 * Math.cos(ph), rz + 0.03 + r * 0.8 * Math.sin(ph) * Math.sin(th)];
    }, 10, 8, red);
    m.T = null;
  }

  function buildRose() {
    var m = new Mesh();
    var APEX = [0, -2.1, 0];           // the roses all lean away from here
    var TIE_Y = -1.38, CUT_Y = -2.15;  // where the ribbon sits / where the stems end
    var roses = [{ pos: [0, 0.55, 0], s: 0.95, N: 30, bundle: [0, 0], ring: 0 }];
    var k, ringN = 5;
    for (k = 0; k < ringN; k++) {
      var a = 0.45 + k * Math.PI * 2 / ringN;
      roses.push({ pos: [1.12 * Math.cos(a), 0.0 + 0.12 * Math.sin(k * 2.1), 1.12 * Math.sin(a)], s: 0.80 - 0.03 * (k % 2), N: 24, bundle: [a, 1] });
    }

    roses.forEach(function (r) {
      var d = norm(sub(r.pos, APEX));
      var tilt = r === roses[0] ? 0.06 : Math.acos(Math.max(-1, Math.min(1, d[1])));
      var az = r === roses[0] ? 0.8 : Math.atan2(d[2], d[0]);
      var xf = placement(r.s, tilt, az, r.pos);

      m.T = xf;                                     // the flower head
      addHead(m, r.N);
      addReceptacleAndSepals(m);
      m.T = null;

      var S0 = xf([0, -0.45, 0]);                   // stem leaves the flower here
      var axis = sub(xf([0, 1, 0]), xf([0, 0, 0]));
      var bx = r.bundle[1] * 0.085 * Math.cos(r.bundle[0]), bz = r.bundle[1] * 0.085 * Math.sin(r.bundle[0]);
      var B = [bx, TIE_Y, bz], E = [bx * 1.5, CUT_Y, bz * 1.5];
      var P1 = [S0[0] - axis[0] * 0.55, S0[1] - axis[1] * 0.55, S0[2] - axis[2] * 0.55];
      var P2 = [B[0], B[1] + 0.55, B[2]];
      addTube(m, function (t) {                     // curved stem down to the tie
        var q = 1 - t;
        return [q * q * q * S0[0] + 3 * q * q * t * P1[0] + 3 * q * t * t * P2[0] + t * t * t * B[0],
                q * q * q * S0[1] + 3 * q * q * t * P1[1] + 3 * q * t * t * P2[1] + t * t * t * B[1],
                q * q * q * S0[2] + 3 * q * q * t * P1[2] + 3 * q * t * t * P2[2] + t * t * t * B[2]];
      }, function (t) { return 0.040 - 0.004 * t; }, stemColor, 22);
      addTube(m, function (t) { return lerp3(B, E, t); },   // the cut ends under the ribbon
              function () { return 0.036; }, stemColor, 4);
    });

    /* leaves peeking out between the roses */
    for (k = 0; k < 5; k++) {
      var psi = 0.45 + (k + 0.5) * Math.PI * 2 / ringN;
      var A = [0.07 * Math.cos(psi), TIE_Y + 0.12, 0.07 * Math.sin(psi)];
      addLeaf(m, A, psi, 1.30 - 0.12 * (k % 2), 0.26, 1.0, 0.30);
    }
    addRibbon(m, TIE_Y + 0.02, 0.145);

    return {
      pos: new Float32Array(m.pos), nor: new Float32Array(m.nor), col: new Float32Array(m.col),
      idx: m.pos.length / 3 > 65535 ? new Uint32Array(m.idx) : new Uint16Array(m.idx),
      wide: m.pos.length / 3 > 65535
    };
  }

  /* ---------- shaders ---------- */
  var VS = [
    "attribute vec3 aPos; attribute vec3 aNor; attribute vec3 aCol;",
    "uniform mat4 uRot; uniform mat4 uProj; uniform vec3 uTrans;",
    "varying vec3 vN; varying vec3 vV; varying vec3 vCol;",
    "void main(){",
    "  vec3 p = (uRot * vec4(aPos, 1.0)).xyz + uTrans;",
    "  vN = (uRot * vec4(aNor, 0.0)).xyz;",
    "  vV = -p; vCol = aCol;",
    "  gl_Position = uProj * vec4(p, 1.0);",
    "}"
  ].join("\n");

  var FS = [
    "precision mediump float;",
    "varying vec3 vN; varying vec3 vV; varying vec3 vCol;",
    "void main(){",
    "  vec3 n = normalize(vN); vec3 v = normalize(vV);",
    "  if (dot(n, v) < 0.0) n = -n;                      // petals are lit on both sides",
    "  vec3 L = normalize(vec3(-0.45, 0.70, 0.60));",
    "  float wrap = clamp((dot(n, L) + 0.45) / 1.45, 0.0, 1.0);",
    "  vec3 amb = mix(vec3(0.97, 0.92, 0.93), vec3(1.0, 0.99, 0.98), n.y * 0.5 + 0.5);",
    "  vec3 col = vCol * (amb * 0.78 + vec3(1.0, 0.97, 0.92) * 0.34 * wrap * wrap);",
    "  float fres = pow(1.0 - abs(dot(n, v)), 2.5);",
    "  col += vec3(1.0, 0.86, 0.88) * fres * 0.10;       // soft blush on the edges",
    "  vec3 h = normalize(L + v);",
    "  col += vec3(1.0) * pow(max(dot(n, h), 0.0), 28.0) * 0.10;   // satin sheen",
    "  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);",
    "}"
  ].join("\n");

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  /* ---------- public: RoseGL.create(canvas, {onFail, onTouch}) ---------- */
  function create(canvas, opts) {
    opts = opts || {};
    var gl = null, failed = false, running = false, preparing = false, raf = 0;
    var U = {}, count = 0, indexType = 0;
    var ry = 0.7, rx = 0.42, vel = 0, dragging = false, lastX = 0, lastY = 0, lastMove = 0, lastT = 0;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var FOV = 32 * Math.PI / 180;

    function fail(err) {
      failed = true;
      if (window.console) console.error("3D rose unavailable:", err);
      if (opts.onFail) opts.onFail();
    }

    function init() {
      if (gl) return true;
      try {
        gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true }) ||
             canvas.getContext("experimental-webgl");
        if (!gl) throw new Error("WebGL not supported");
        var prog = gl.createProgram();
        gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
        gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
        gl.useProgram(prog);

        var mesh = buildRose();
        if (mesh.wide && !gl.getExtension("OES_element_index_uint")) throw new Error("index type");
        count = mesh.idx.length;
        indexType = mesh.wide ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;

        function attrib(name, data) {
          var b = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, b);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          var loc = gl.getAttribLocation(prog, name);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
        }
        attrib("aPos", mesh.pos); attrib("aNor", mesh.nor); attrib("aCol", mesh.col);
        var ib = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);

        U.rot = gl.getUniformLocation(prog, "uRot");
        U.proj = gl.getUniformLocation(prog, "uProj");
        U.trans = gl.getUniformLocation(prog, "uTrans");
        gl.enable(gl.DEPTH_TEST);
        gl.clearColor(0, 0, 0, 0);
        return true;
      } catch (err) { fail(err); return false; }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return false;
      var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      gl.viewport(0, 0, pw, ph);
      return true;
    }

    function draw() {
      if (!resize()) return;
      var aspect = canvas.width / canvas.height;
      // fit the whole rose (head to stem tip) in view, on any screen shape
      var needH = 3.5, needW = 3.9;
      var dist = Math.max((needH / 2) / Math.tan(FOV / 2), (needW / 2) / (Math.tan(FOV / 2) * aspect));
      var rot = mul(rotX(rx), rotY(ry));
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(U.rot, false, rot);
      gl.uniformMatrix4fv(U.proj, false, perspective(FOV, aspect, 0.5, 30));
      gl.uniform3f(U.trans, 0, 0.40, -dist);
      gl.drawElements(gl.TRIANGLES, count, indexType, 0);
    }

    function frame(now) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      var dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
      lastT = now;
      if (!dragging) {
        ry += vel * dt; vel *= Math.pow(0.04, dt);       // glide after a flick
        if (!reduced && now - lastMove > 1800) ry += 0.38 * dt;   // slow idle turn
      }
      draw();
    }

    /* drag to turn */
    canvas.addEventListener("pointerdown", function (e) {
      dragging = true; vel = 0; lastX = e.clientX; lastY = e.clientY; lastMove = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      if (opts.onTouch) opts.onTouch();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      ry += dx * 0.012;
      rx = Math.max(0.0, Math.min(0.95, rx + dy * 0.006));
      vel = dx * 0.012 * 60 * 0.6;
      lastMove = performance.now();
    });
    function release() { dragging = false; lastMove = performance.now(); }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    // keep her finger on the rose from also flipping the page
    ["touchstart", "touchend"].forEach(function (t) {
      canvas.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });

    return {
      prime: function () {
        if (failed) return;
        if (!gl && !init()) return;
        try { draw(); }
        catch (err) { fail(err); }
      },
      prepare: function () {
        if (failed || gl || preparing) return;
        preparing = true;
        var warm = function () { preparing = false; if (!failed && !gl) init(); };
        // Build the bouquet while she is reading the last drawing, so opening
        // the rose page can render immediately. Fall back for browsers without
        // requestIdleCallback.
        if (window.requestIdleCallback) window.requestIdleCallback(warm, { timeout: 900 });
        else window.setTimeout(warm, 150);
      },
      start: function () {
        if (failed || running) return;
        if (!gl && !init()) return;
        running = true; lastT = 0; lastMove = performance.now();
        raf = requestAnimationFrame(frame);
      },
      stop: function () { running = false; cancelAnimationFrame(raf); }
    };
  }

  window.RoseGL = { create: create };
})();
