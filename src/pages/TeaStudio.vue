<script setup>
import {isVideo, videoAccept} from '../lib/videos'
import SubmissionReceipt from '../components/SubmissionReceipt.vue'
const unsupported=ref(false)
import {ref,onBeforeUnmount,computed} from 'vue'
import {ElMessage} from 'element-plus'
import {tea,stamp,setOrderStatus,uid} from '../lib/store'
import {confirm} from '../lib/actions'
import {film,media} from '../lib/teaMedia'
import LocalVideo from '../components/LocalVideo.vue'
const {order:o}=defineProps({order:Object})
o.lines??=['春山初醒，云雾还未散去','一叶新绿，泡开满杯春光','山岚茶事  ·  一杯春山']
const canvas=ref(),busy=ref(false),pct=ref(0),clip=ref(),url=ref(''),agreed=ref(false)
const controller=new AbortController()
const editing=computed(()=>o.status==='待交付')
const last=computed(()=>o.versions.at(-1))
function clear(){
 URL.revokeObjectURL(url.value)
 url.value='';clip.value=null;agreed.value=false
}
onBeforeUnmount(()=>{controller.abort();clear()})
function choose(file){
 if(!file)return
 if(!isVideo(file))return ElMessage.warning('请选择非空视频文件')
 clear()
 unsupported.value=false
 clip.value=file
 url.value=URL.createObjectURL(file)
}
async function render(){
 clear();busy.value=true;pct.value=0
 try{
  const data=await film(canvas.value,tea.image,o.lines,v=>pct.value=v,controller.signal)
  if(!controller.signal.aborted)await choose(new File([data],'一杯春山_V'+o.version+'.mp4',{type:data.type}))
 }catch{if(!controller.signal.aborted)ElMessage.error('当前浏览器无法导出 MP4，请使用新版 Chrome 或上传视频')}
 finally{busy.value=false}
}
async function submit(){
 if(!clip.value||!agreed.value||busy.value||!editing.value)return
 if(!await confirm('确认将此版本提交给山岚茶事？','提交作品'))return
 if(!editing.value||busy.value||!clip.value)return
 busy.value=true
 try{
  const videoKey=uid('video')
  await media(videoKey,clip.value)
  o.files=[{videoKey,name:clip.value.name,type:'video',size:clip.value.size}]
  o.versions.push({version:o.version,at:stamp(),result:'待验收',files:o.files,note:o.note||'春茶广告片，请查收。'})
  setOrderStatus(o,'待验收');o.hours=72;clear()
 }catch{ElMessage.error('本机视频保存失败，请检查浏览器存储空间后重新提交')}
 finally{busy.value=false}
}
</script>
<template>
<SubmissionReceipt v-if="o.status==='待验收'" :order="o"/>
<div v-else class="studio">
 <RouterLink to="/creator/orders">← 我的订单</RouterLink>
 <h1>{{editing?'制作与交付':o.status}}</h1>
 <p>{{o.title}}　 /　山岚茶事　 ·　¥200　 ·　V{{o.version}}　 <RouterLink to="/tasks/tea">查看需求</RouterLink></p>
 <p v-if="last?.reason">修改意见：{{last.reason}}</p>
 <div v-if="editing" class="desk">
  <section>
   <h2>01　编辑分镜</h2>
   <p>调整三段字幕后生成样片，或直接上传成片。</p>
   <label v-for="(scene,i) in ['茶山晨雾','茶汤特写','品牌落版']" :key="scene">
    {{['00–05','05–10','10–15'][i]}} 秒　{{scene}}
    <el-input v-model="o.lines[i]" :disabled="busy" maxlength="22" show-word-limit @input="clear"/>
   </label>
   <el-button type="primary" plain :disabled="busy||o.lines.some(x=>!x.trim())" @click="render">{{busy?'生成中 '+pct+'%':'生成广告样片'}}</el-button>
   <el-button :disabled="busy" @click="$refs.file.click()">上传视频</el-button>
   <input ref="file" type="file" :accept="videoAccept" hidden @change="choose($event.target.files[0]);$event.target.value=''">
   <p>支持横屏、竖屏及多种视频格式<br>生成约需 15 秒，请保持此页在前台。</p>
  </section>
  <section @dragover.prevent @drop.prevent="!busy && choose($event.dataTransfer.files[0])">
   <h2>02　预览与提交</h2>
   <canvas v-show="busy" ref="canvas" width="1920" height="1080"/>
   <video v-if="url && !unsupported" :key="url" :src="url" controls playsinline @error="unsupported=true"/>
   <p v-else-if="url">当前浏览器无法预览此格式，仍可提交原视频。</p>
   <img v-else-if="!busy" :src="tea.image" alt="山岚茶事参考图">
   <a v-if="url" :href="url" :download="clip.name">已选择 · {{clip.name}}</a>
   <p v-else-if="!busy">可将视频拖到这里，或点击左侧上传视频。</p>
   <el-input v-model="o.note" type="textarea" :rows="2" placeholder="交付说明（选填）" maxlength="300"/>
   <el-checkbox v-model="agreed">我确认作品原创，素材已获授权</el-checkbox>
   <el-button type="primary" :disabled="busy||!clip||!agreed" @click="submit">提交作品</el-button>
  </section>
 </div>
 <section v-else>
  <h2>交付记录 · {{o.id}}</h2>
  <div v-for="v in [...o.versions].reverse()" :key="v.version">
   <p>V{{v.version}}　{{v.at}}　{{v.result}}　{{v.note}}</p>
   <LocalVideo v-if="v.files[0]?.videoKey" :file="v.files[0]" style="max-width:620px"/>
  </div>
  <RouterLink to="/creator/orders">返回我的订单 →</RouterLink>
 </section>

</div>
</template>
<style scoped>
.studio{color:#23334d;font-size:14px;overflow-wrap:anywhere}
.studio h1{font-size:26px;margin:16px 0 6px}
.studio p{margin:8px 0 18px;color:#64748b;font-size:13px;line-height:1.8}
.studio a{color:#1645ed;display:inline-block;margin:8px 0}
.desk{display:grid;grid-template-columns: minmax(320px,2fr) minmax(350px,3fr);gap:18px}
section{background:white;border-radius:12px;padding:22px;border:1px solid #e3e8ef;min-width:0}
.studio h2{font-size:17px;margin:0 0 14px}
.studio .el-checkbox{display:flex;width:100%;margin:10px 0}.studio .el-button+.el-button{margin-left:8px}
.studio label{display:block;margin:16px 0;font-size:13px}
.studio .el-input{margin-top:8px}
video,canvas,img{width:100%;border-radius:8px;display:block;aspect-ratio:16/9}
@media(max-width:1100px){.desk{grid-template-columns:minmax(0,1fr)}section{padding:14px}}
</style>
