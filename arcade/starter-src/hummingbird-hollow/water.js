// The river and the lake: a mirrored render of the world, bent by ripples, over clear water.
import * as T from 'three'
import { AIR, SHOW, U } from './look.js'

export function makeWater(ripple) {
  const mirror = new T.WebGLRenderTarget(4, 4)
  const uniforms = { ...U, uMirror: { value: mirror.texture }, uRip: { value: ripple }, uTM: { value: new T.Matrix4() }, uSplash: { value: new T.Vector4(0, 0, -100, 0) }, uShal: { value: new T.Color(0.20, 0.86, 0.74) }, uDeep: { value: new T.Color(0.010, 0.26, 0.33) }, uMurk: { value: 0.34 } }
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms,
    vertexShader: `attribute vec3 flow;varying vec3 vF,vWP;varying vec4 vM;uniform mat4 uTM;void main(){vF=flow;vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vM=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vF,vWP;varying vec4 vM;uniform sampler2D uMirror,uRip;uniform vec4 uSplash;uniform vec3 uShal,uDeep;uniform float uMurk;${AIR}${SHOW}
void main(){
  float depth=vF.x;if(depth<-.03)discard;
  float o=openAt(vWP.z),dist=distance(vWP,cameraPosition);vec3 V=(cameraPosition-vWP)/dist;
  // Ripples ride the current: along the river's own bends in the forest, drifting on the lake
  vec2 r=vF.yz*vec2(1.7,1.);float t=uTime;
  vec3 a=texture2D(uRip,r*.62+vec2(0.,t*.10)).xyz,b=texture2D(uRip,r*1.45+vec2(.013*t,t*.19)).xyz;
  vec3 c=texture2D(uRip,vWP.xz*.031+t*vec2(.011,.008)).xyz,d=texture2D(uRip,vWP.zx*.083-t*vec2(.014,.02)).xyz;
  vec2 fast=(a.xy+b.xy-1.),slow=(c.xy*.75+d.xy*.5-.625);
  vec2 g=mix(fast*.44,slow*.125,o)*mix(1.,.35,smoothstep(20.,170.,dist));
  float sd=distance(vWP.xz,uSplash.xy),st=uTime-uSplash.z;if(st<4.&&st>0.){float w=sin(sd*7.-st*13.)*exp(-pow(sd-st*2.6,2.)*1.1)*exp(-st*.9)*.5;g+=normalize(vWP.xz-uSplash.xy+.001)*w;}
  vec3 n=normalize(vec3(g.x,1.,g.y));
  float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);fr=min(fr*1.12,1.);
  vec2 uv=vM.xy/vM.w;vec3 refl=texture2D(uMirror,clamp(uv+n.xz*vec2(.55,.9)*mix(.30,.24,o),.002,.998)).rgb;refl=pow(refl,vec3(2.2));refl=refl*.62/max(vec3(1.)-refl*.86,vec3(.1))/uEx;
  float sunny=dapple(vWP);
  // Clear shallows, turquoise shelves, deep green-blue middle
  float murk=1.-exp(-max(depth,0.)*mix(.75,uMurk,o));
  vec3 body=mix(mix(vec3(.10,.26,.25),vec3(.020,.105,.125),smoothstep(.1,1.4,depth)),mix(uShal,uDeep,smoothstep(.2,4.8,depth)),o);
  vec3 day=uSunCol*.2;float ca=texture2D(uLight,vWP.xz*.09+t*vec2(.021,.013)).r+texture2D(uLight,vWP.zx*.13-t*vec2(.017,.02)).r;float soft=mix(.22,.42,sunny);body*=mix(vec3(.10)+1.5*soft*day,day*.8+uAmbT*.35,o);body+=vec3(.30,.46,.44)*ca*ca*soft*(1.-o)*.45;body*=1.+slow.x*.6;
  float edge=smoothstep(-.03,.10,depth);
  float foam=smoothstep(.46,.86,a.z*.55+b.z*.55)*mix(.38*smoothstep(1.1,.1,depth)+.05,.55*smoothstep(.45,.05,depth),o);
  foam=max(foam,smoothstep(.50,1.05,b.z*.6+a.z*.5)*(1.-o)*.30)*edge;
  vec3 hv=normalize(V+uSun);float spec=pow(max(dot(normalize(vec3(g.x*1.5,1.,g.y*1.5)),hv),0.),mix(420.,620.,o))*sunny*mix(9.,15.-9.*uIsle,o)*smoothstep(260.,40.,dist);
  float al=max(murk,foam);al=al+(1.-al)*fr;
  vec3 col=body*murk*(1.-foam)*(1.-fr)+vec3(.80,.92,.95)*foam*(uAmbT*.5+uSunCol*.17*sunny)*(1.-fr)+refl*fr+uSunCol*.2*spec;
  al=max(al,.02);vec4 hz=hazeAt(vWP,dist);col=mix(col/al,hz.rgb,hz.a);al=mix(al,1.,1.-exp(-dist*.012));
  gl_FragColor=vec4(show(col)*al*edge,al*edge);}`,
  })

  // Mirrored camera, clipped at the surface
  const cam = new T.PerspectiveCamera(), plane = new T.Plane(), clip = new T.Vector4(), q = new T.Vector4(), look = new T.Vector3(), up = new T.Vector3()
  return {
    material, mirror, uniforms,
    dispose() { mirror.dispose(); material.dispose() },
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
