<script setup>
import {useRouter} from 'vue-router'
import {tea,state,addOrder} from '../lib/store'
import {confirm} from '../lib/actions'
const router=useRouter()
const date=new Date()
date.setDate(date.getDate()+3)
async function accept(){
 if(!tea.order){
  if(!await confirm('接单后 3 天内交付 1 条广告片。赏金 ¥200，含 2 轮修改。','确认接单'))return
  if(!tea.order)addOrder(tea,tea.price*100,state.session.nickname)
 }
 Object.assign(state.session,{loggedIn:true,role:'creator'})
 router.push('/creator/orders/'+tea.order.id)
}
async function repeat(){
 const o=tea.order
 if(await confirm('保留历史交付记录，返回首页领取新一期任务？','再次接单')){o.archived=true;router.push('/')}
}
</script>
<template>
<main id="page-content" class="brief">
 <nav><RouterLink to="/">首页</RouterLink>　/　<RouterLink to="/tasks">任务广场</RouterLink>　/　任务详情</nav>
 <header>
  <div><span>{{tea.status}}</span>　山岚茶事　·　短视频<h1>{{tea.title}}</h1>
  {{tea.order?'接单时间：'+tea.order.created:'招募截止：'+date.toLocaleDateString('zh-CN')+' 23:59'}}　 ·　 接单后 3 天交付</div>
  <div class="action"><strong>¥ 200</strong><el-button size="large" type="primary" @click="accept">{{!tea.order?'立即接单':tea.status==='待交付'?'继续制作':'查看交付记录'}}</el-button>
  <button v-if="tea.order && tea.status!=='待交付'" @click="repeat">再次接单</button></div>
 </header>
 <article>
  <div class="cover" :style="{backgroundImage:'url('+tea.image+')'}"><small>山 岚 茶 事　 /　 春 茶 上 新</small><b>一杯春山</b>高山绿茶 · 品牌短片</div>
  <h2>创作需求</h2>
  <p>为山岚高山绿茶制作一条 15 秒横版新品广告，投放于品牌店铺首页。让观众先感受到清晨茶山的湿润空气，再看清茶汤色泽与茶罐包装。整体节奏舒缓，以松绿、浅金为主色。</p>
  <h2>分镜参考</h2>
  <p><em>00–05 秒</em>晨雾笼罩茶园，镜头缓慢推进，点出春茶产地。<br>
  <em>05–10 秒</em>切至杯中茶汤，突出清透色泽与鲜叶细节。<br>
  <em>10–15 秒</em>茶罐与茶杯同框，落版品牌名及一句广告语。</p>
  <h2>制作与交付</h2>
  <p>{{tea.deliverables}}。茶罐形状、金色纹样和包装颜色须与参考图一致，字幕不遮挡产品。可用站内分镜工具制作无声样片，也可上传自行制作的成片。<a :href="tea.image" download="山岚春茶.webp">下载参考图 ↓</a></p>
  <aside>请直接提交视频文件，不要打包。保留工程文件、生成提示词与素材授权记录，验收时备查。含 2 轮免费修改，不得使用未经授权的素材或夸大功效。</aside>
 </article>
</main>
</template>
<style scoped>
.brief{width:min(960px,94%);margin:26px auto 72px;font-size:14px;color:#526076;line-height:1.8}
nav{margin-bottom:16px;font-size:13px}
header,article{background:white;border:1px solid #e4e9ef;border-radius:12px;padding:28px 36px;margin-bottom:16px}
header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px}
span{background:#e3f6ed;color:#11704b;padding:5px 10px;border-radius:5px}
h1,h2{color:#152337;margin:8px 0;font-weight:650}
h1{font-size:clamp(21px,3vw,30px)}
h2{font-size:18px;margin-top:24px}
.action{display:grid;gap:6px;min-width:148px;text-align:center}
strong{font-size:30px;color:#ef5625}
 .cover{min-height:clamp(170px,36vw,330px);display:flex;flex-direction:column;justify-content:center;background-size:cover;background-position:center 54%;padding:5%;color:white;border-radius:8px}
b{display:block;font:500 clamp(26px,4vw,48px) serif;letter-spacing:.12em;margin:10px 0}
p{line-height:2;margin:0}em{display:inline-block;width:98px;font-style:normal;color:#167058;font-weight:600}
aside{background:#fff7ec;color:#92541e;padding:14px 18px;margin-top:18px;border-radius:6px}
a:hover,p a{color:#1645ed}
@media(max-width:650px){header,article{padding:16px}.action{width:100%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}.cover{background-position:60% center;text-shadow:0 1px 5px black}}
</style>
