<script setup>
import {watch,ref} from 'vue'
import {media} from '../lib/teaMedia'
const props=defineProps({file:Object})
const url=ref(''),bad=ref(false)
watch(()=>props.file.videoKey,async(key,_,cleanup)=>{
 let active=true;bad.value=false
 cleanup(()=>{active=false;URL.revokeObjectURL(url.value)})
 url.value=''
 const blob=await media(key).catch(()=>null)
 if(active&&blob)url.value=URL.createObjectURL(blob)
},{immediate:true})
</script>
<template><div><p v-if="bad">浏览器无法预览，请下载原文件查看。</p><video v-if="url&&!bad" @error="bad=true" :src="url" controls playsinline style="width:100%;border-radius:8px"/><a v-if="url" :href="url" :download="file.name">下载 · {{file.name}}</a><span v-else>未读取到本机视频 · {{file.name}}</span></div></template>
