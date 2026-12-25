<script setup>
import {CircleCheck, Clock3, FileVideo} from 'lucide-vue-next'
import LocalVideo from './LocalVideo.vue'
import {computed} from 'vue'
const props=defineProps({order:Object})
const version=computed(()=>props.order.versions.at(-1))
</script>
<template>
<section class="receipt">
 <CircleCheck :size="70" color="#0ca777" :stroke-width="1.6"/>
 <h1>提交完成</h1>
 <p class="waiting"><Clock3 :size="17"/>等待商家审核</p>
 <p>审核结果将通过站内消息通知你，无需重复提交。</p>
 <ol><li>已接单</li><li>已提交</li><li>商家审核中</li><li>验收完成</li></ol>
 <div class="summary">
  <h2>{{order.title}}</h2>
  <p>订单编号　{{order.id}}</p>
  <p>提交时间　{{version.at}}　 ·　V{{version.version}}</p>
  <p v-if="version.note">交付说明　{{version.note}}</p>
  <div class="delivery-document-list"><template v-for="file in version.files" :key="file.videoKey||file.uid"><details v-if="file.videoKey">
   <summary><FileVideo :size="17"/> {{file.name}}　·　查看作品</summary>
   <LocalVideo v-if="file.videoKey" :file="file"/>
  </details><p v-else>{{file.name}}</p></template></div>
 </div>
 <div class="links"><RouterLink to="/">继续找单</RouterLink><RouterLink to="/creator/orders">返回我的订单 →</RouterLink></div>
</section>
</template>
<style scoped>
.receipt{background:white;border-radius:14px;border:1px solid #e6ebf3;padding:clamp(20px,4vw,52px);text-align:center;color:#17263f;overflow-wrap:anywhere}
h1{font-size:30px;font-weight:650;margin:12px 0}
.waiting,summary,.links{display:flex;align-items:center;justify-content:center;gap:8px}
p{color:#65738a;line-height:1.7;font-size:14px;margin:6px 0}
.waiting{color:#1956da;font-size:18px;font-weight:600}
ol{display:flex;padding:0;list-style:none;margin:32px auto;max-width:650px}
li{flex:1;font-size:13px;color:#2055de;position:relative}
li:before{display:block;content:'';width:12px;height:12px;background:currentColor;border-radius:50%;margin:0 auto 10px}
li:not(:last-child):after{position:absolute;content:'';left:calc(50% + 10px);right:calc(-50% + 10px);top:5px;background:currentColor;height:2px}
li:nth-child(3):before{box-shadow:0 0 0 5px #e0ebff}
li:last-child{color:#a5b0c0}li:nth-child(3):after{background:#dee5ef}
.summary{text-align:left;padding:20px;background:#f6f8fc;border-radius:9px;max-width:650px;margin:auto}
h2{font-size:17px;margin:0 0 12px}
summary{justify-content:flex-start;color:#1956da;font-size:14px;cursor:pointer;margin:14px 0 6px}
.links{margin-top:26px;flex-wrap:wrap}
.links a{border:1px solid #d4ddef;border-radius:6px;font-size:14px;padding:11px 17px}
.links a:last-child{background:#1645ed;color:white;border-color:#1645ed}
</style>
