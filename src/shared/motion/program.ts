export type Values = Record<string, number[]>;
export type Draw = (width: number, height: number, values: Values) => void;

/** Compiles one full-canvas shader and returns its draw call, or null where WebGL is missing. */
export function program(canvas: HTMLCanvasElement, body: string, options?: WebGLContextAttributes): Draw | null {
  const gl = canvas.getContext('webgl', { antialias: false, ...options });
  const p = gl?.createProgram();
  if (!gl || !p) return null;
  const add = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
  };
  add(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  add(gl.FRAGMENT_SHADER, `precision highp float;${body}`);
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at: Record<string, WebGLUniformLocation | null> = {};
  return (width, height, values) => {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    for (const [name, v] of Object.entries(values)) {
      at[name] ??= gl.getUniformLocation(p, name);
      if (v.length === 1) gl.uniform1f(at[name], v[0]);
      else gl.uniform2f(at[name], v[0], v[1]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
