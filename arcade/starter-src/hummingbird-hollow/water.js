// The river and the lake: a mirrored render of the world, bent by ripples, over clear water.
import * as T from 'three'
import { AIR, U } from './look.js'

export function makeWater(ripple) {
  const mirror = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 0 })
  const uniforms = { ...U, uMirror: { value: mirror.texture }, uRip: { value: ripple }, uTM: { value: new T.Matrix4() }, uSplash: { value: new T.Vector4(0, 0, -100, 0) } }
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms,
    vertexShader: `attribute vec3 flow;varying vec3 vF,vWP;varying vec4 vM;uniform mat4 uTM;void main(){vF=flow;vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vM=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vF,vWP;varying vec4 vM;uniform sampler2D uMirror,uRip;uniform vec4 uSplash;${AIR}
void main(){
  float depth=vF.x;if(depth<-.03)discard;
  float o=openAt(vWP.z),dist=distance(vWP,cameraPosition);vec3 V=(cameraPosition-vWP)/dist;
  // Ripples ride the current: along the river's own bends in the forest, drifting on the lake
  vec2 r=vF.yz*vec2(1.7,1.);float t=uTime;
  vec3 a=texture2D(uRip,r*.62+vec2(0.,t*.10)).xyz,b=texture2D(uRip,r*1.45+vec2(.013*t,t*.19)).xyz;
  vec3 c=texture2D(uRip,vWP.xz*.031+t*vec2(.011,.008)).xyz,d=texture2D(uRip,vWP.zx*.083-t*vec2(.014,.02)).xyz;
  vec2 fast=(a.xy+b.xy-1.),slow=(c.xy*.75+d.xy*.5-.625);
  vec2 g=mix(fast*.34,slow*.125,o)*mix(1.,.35,smoothstep(20.,170.,dist));
  float sd=distance(vWP.xz,uSplash.xy),st=uTime-uSplash.z;if(st<4.&&st>0.){float w=sin(sd*7.-st*13.)*exp(-pow(sd-st*2.6,2.)*1.1)*exp(-st*.9)*.5;g+=normalize(vWP.xz-uSplash.xy+.001)*w;}
  vec3 n=normalize(vec3(g.x,1.,g.y));
  float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);fr=min(fr*1.12,1.);
  vec2 uv=vM.xy/vM.w;vec3 refl=texture2D(uMirror,clamp(uv+n.xz*vec2(.55,.9)*mix(.30,.24,o),.002,.998)).rgb;
  float sunny=dapple(vWP);
  // Clear shallows, turquoise shelves, deep green-blue middle
  float murk=1.-exp(-max(depth,0.)*mix(.62,.36,o));
  vec3 body=mix(mix(vec3(.16,.34,.27),vec3(.035,.125,.12),smoothstep(.1,1.4,depth)),mix(vec3(.20,.86,.74),vec3(.012,.30,.36),smoothstep(.2,4.8,depth)),o);
  body*=mix(.30+.85*sunny,1.,o);body*=1.+slow.x*.6;
  float edge=smoothstep(-.03,.10,depth);
  float foam=smoothstep(.46,.86,a.z*.55+b.z*.55)*mix(.62*smoothstep(1.5,.3,depth)+.16,.55*smoothstep(.45,.05,depth),o);
  foam=max(foam,smoothstep(.62,.95,b.z*.6+a.z*.5)*(1.-o)*.55)*edge;
  vec3 hv=normalize(V+uSun);float spec=pow(max(dot(normalize(vec3(g.x*1.5,1.,g.y*1.5)),hv),0.),mix(420.,620.,o))*sunny*mix(9.,15.,o)*smoothstep(260.,40.,dist);
  float al=max(murk,foam);al=al+(1.-al)*fr;
  vec3 col=body*murk*(1.-foam)*(1.-fr)+vec3(.80,.92,.95)*foam*(.30+.75*sunny)*(1.-fr)+refl*fr+vec3(1.,.93,.76)*spec;
  col=haze(col,vWP,dist)*1.;al=mix(al,1.,1.-exp(-dist*.012));
  gl_FragColor=vec4(col*edge,al*edge);}`,
  })

  // Mirrored camera, clipped at the surface
  const cam = new T.PerspectiveCamera(), plane = new T.Plane(), clip = new T.Vector4(), q = new T.Vector4(), look = new T.Vector3(), up = new T.Vector3()
  return {
    material, mirror, uniforms,
    render(renderer, scene, eye) {
      cam.layers.set(0); cam.layers.enable(2)
      cam.position.copy(eye.position); cam.position.y *= -1
      eye.getWorldDirection(look); look.y *= -1; look.add(cam.position)
      up.set(0, 1, 0).applyQuaternion(eye.quaternion); up.y *= -1; cam.up.copy(up); cam.lookAt(look)
      cam.projectionMatrix.copy(eye.projectionMatrix); cam.near = eye.near; cam.far = eye.far; cam.updateMatrixWorld()
      uniforms.uTM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse)
      plane.setFromNormalAndCoplanarPoint(up.set(0, 1, 0), look.set(0, -0.06, 0)).applyMatrix4(cam.matrixWorldInverse)
      clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant)
      const e = cam.projectionMatrix.elements
      q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14])
      clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1; e[14] = clip.w
      cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
      renderer.setRenderTarget(mirror); renderer.clear(); renderer.render(scene, cam)
    },
  }
}
