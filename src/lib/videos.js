const extensions='mp4,m4v,mov,avi,mkv,webm,wmv,flv,3gp,3g2,mpg,mpeg,mpe,ts,mts,m2ts,ogv,vob,rm,rmvb,asf,mxf,divx,f4v,hevc,h264,h265,av1,mpv,dv,m2v,qt,amv,mod,tod,3gpp,mj2,y4m,ogm,ivf'.split(',')
export const videoAccept=['video/*',...extensions.map(x=>'.'+x)].join(',')
export function isVideo(file){
 return file?.size>0 && (file.type?.startsWith('video/') || extensions.includes(file.name.toLowerCase().split('.').pop()))
}
