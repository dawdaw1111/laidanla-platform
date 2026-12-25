<script setup>
import {Clock3,SquarePlay,Image,FileText} from 'lucide-vue-next'
import {computed} from 'vue'
const props=defineProps({task:Object})
defineEmits(['open'])
const deadline=computed(()=>{
 const end=new Date()
 end.setHours(end.getHours()+(props.task.remaining||72))
 return end.toLocaleDateString('sv-SE')+' 23:59'
})
const label=computed(()=>({'短视频':'AI视频','商品主图':'AI绘画','模特换装':'AI换装','详情页':'详情页设计','营销文案':'营销文案'}[props.task.category]||props.task.category))
</script>
<template>
<article class="market-task-card">
 <h3><button @click="$emit('open',task)" :title="task.title">{{task.title}}<span v-if="task.volume">（总需求量：{{task.volume}}）</span></button></h3>
 <p><component :is="task.category==='短视频'?SquarePlay:task.category==='营销文案'?FileText:Image" />{{label}}</p>
 <p><Clock3/>{{deadline}}</p>
 <div class="market-card-bottom">
  <strong><small>¥</small> {{task.price.toLocaleString('en-US')}}</strong>
  <button aria-label="查看任务" @click="$emit('open',task)">{{task.status && task.status!=='招募中'?task.status==='待验收'?'待审核':task.status:'待接单'}}</button>
 </div>
</article>
</template>
<style scoped>
article.market-task-card{background:#fff;position:relative;border:1px solid #e8ebf0;border-radius:5px;padding:17px 18px 13px;transition:box-shadow .2s,border-color .2s;min-width:0}
article:hover{border-color:#a8c7ff;box-shadow:0 5px 15px #21467e10}
h3{margin:0 0 10px;font-size:16px;line-height:1.5;min-height:48px;color:#13243d;font-weight:600}
h3 button{font:inherit;color:inherit;text-align:left;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
h3 button:after{content:'';position:absolute;inset:0}
h3 span{display:block;font-size:14px;line-height:24px;font-weight:500}
p{display:flex;align-items:center;gap:6px;color:#556780;margin:0;font-size:12px;line-height:24px}
p svg{width:15px;height:15px;color:#98a4b7}
.market-card-bottom{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
strong{color:#ff5728;font-size:21px;line-height:26px}small{font-size:13px}
.market-card-bottom button{position:relative;z-index:1;border:1px solid #b8d8ff;color:#176be0;background:#eef6ff;padding:2px 6px;border-radius:3px;font-size:12px}
article:hover h3{color:#1645ed}
</style>
