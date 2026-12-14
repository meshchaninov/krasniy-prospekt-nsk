// Optional extended-range presentation. The scene remains linear FP16 in WebGL.
// RGB is transferred through a logarithmic 8-bit bridge to a floating-point
// WebGPU canvas. Ordinary screenshots are always rendered in SDR.
export async function outputDevice(canvas,options,uniform){
 if(!navigator.gpu||!matchMedia('(dynamic-range: high)').matches)return null
 try{
 const a=await navigator.gpu.requestAdapter()
 if(!a)return null
 const d=await a.requestDevice(),surface=document.createElement('canvas')
 surface.style.pointerEvents='none';surface.hidden=true;canvas.after(surface)
 const c=surface.getContext('webgpu')
 if(!c||!c.getConfiguration){surface.remove();return null}
 c.configure({device:d,format:'rgba16float',toneMapping:{mode:'extended'},alphaMode:'opaque',colorSpace:'srgb'})
 if(c.getConfiguration().toneMapping?.mode!=='extended'){surface.remove();d.destroy();return null}
 const mod=d.createShaderModule({code:`
 @vertex fn vertex(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{
 let verts=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
 return vec4f(verts[i],0,1);}
 @group(0) @binding(0) var image:texture_2d<f32>;
 @fragment fn frag(@builtin(position) p:vec4f)->@location(0) vec4f{
 let encoded=textureLoad(image,vec2i(p.xy),0).rgb;
 let radiance=(exp2(encoded*6.)-vec3f(1.))/10.;
 let signal=radiance/(vec3f(1.)+radiance*.34);
 let srgb=select(1.055*pow(signal,vec3f(1./2.4))-vec3f(.055),12.92*signal,signal<=vec3f(.0031308));
 return vec4f(srgb,1.);}`})
 const pipeline=await d.createRenderPipelineAsync({layout:'auto',vertex:{module:mod,entryPoint:'vertex'},fragment:{module:mod,entryPoint:'frag',targets:[{format:'rgba16float'}]}})
 let source,binding
 const row=document.createElement('label'),control=document.createElement('input')
 control.type='checkbox';row.textContent='Расширенный диапазон HDR';row.append(control)
 options.append(row)
 function disable(){control.checked=false;uniform.value=0;surface.hidden=true}
 control.onchange=()=>{uniform.value=Number(control.checked);surface.hidden=!control.checked}
 d.lost.then(()=>{disable();row.remove()})
 return ()=>{
 if(!control.checked)return
 try{
 if(!source||surface.width!==canvas.width||surface.height!==canvas.height){
 source?.destroy();surface.width=canvas.width;surface.height=canvas.height
 source=d.createTexture({size:[canvas.width,canvas.height],format:'rgba8unorm',usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING})
 binding=d.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:source.createView()}]})
 }
 d.queue.copyExternalImageToTexture({source:canvas},{texture:source},[canvas.width,canvas.height])
 const encoder=d.createCommandEncoder(),pass=encoder.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:'clear',storeOp:'store',clearValue:[0,0,0,1]}]})
 pass.setPipeline(pipeline);pass.setBindGroup(0,binding);pass.draw(3);pass.end();d.queue.submit([encoder.finish()])
 }catch{disable()}
 }
 }catch{return null}
}

