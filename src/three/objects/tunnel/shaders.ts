/** Light strips running along the tunnel walls: a bright line with pulses of cyan travelling forward. */
export const STRIP_VERT = /* glsl */ `
  attribute float aT;
  uniform float uTime; uniform float uProg;
  varying float vPulse; varying float vNear; varying float vD;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    vPulse = smoothstep(0.0, 1.0, 1.0 - abs(fract(uTime * 0.05 - aT * 3.0) - 0.5) * 9.0);
    vNear = exp(-abs(aT - uProg) * 12.0);
    gl_Position = projectionMatrix * mv;
  }`;
export const STRIP_FRAG = /* glsl */ `
  varying float vPulse; varying float vNear; varying float vD;
  void main(){
    vec3 base = vec3(0.90, 0.97, 1.0);
    vec3 cyan = vec3(0.30, 0.74, 0.90);
    vec3 col = mix(base, cyan, clamp(vPulse * 0.9 + vNear * 0.35, 0.0, 1.0));
    float f = smoothstep(95.0, 14.0, vD);
    gl_FragColor = vec4(mix(vec3(0.933, 0.953, 0.976), col, f), 1.0);
  }`;

/** Neural pathways: thin blue lines along the walls that light up near the camera and carry pulses. */
export const PATH_VERT = /* glsl */ `
  attribute float aT; attribute float aPh;
  uniform float uTime; uniform float uProg;
  varying float vA; varying float vD;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    float pulse = smoothstep(0.0, 1.0, 1.0 - abs(fract(uTime * 0.06 + aPh) - aT) * 38.0);
    float near = exp(-abs(aT - uProg) * 16.0);
    vA = 0.20 + 0.75 * pulse + 0.55 * near;
    gl_Position = projectionMatrix * mv;
  }`;
export const PATH_FRAG = /* glsl */ `
  varying float vA; varying float vD;
  void main(){
    float f = smoothstep(85.0, 10.0, vD);
    gl_FragColor = vec4(0.25, 0.62, 0.82, clamp(vA, 0.0, 1.0) * f);
  }`;
