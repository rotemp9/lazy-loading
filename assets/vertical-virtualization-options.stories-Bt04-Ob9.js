import{j as d}from"./index-DlC1yEB1.js";import{S as j,D as A,W as E,a as R,M as $}from"./agenda-view-C-pb_S7W.js";import"./index-D5jfS-9e.js";import"./recurrence-editor-LvAA4hPE.js";import"./index-lf5wH9A6.js";const K={title:"Scheduler/Vertical/Virtualization Options",parameters:{layout:"padded"},tags:["autodocs"]},_=e=>Array.from({length:e},(s,l)=>({Id:l+1,Text:`Owner ${l+1}`})),f=["Project planning","Customer review","Design workshop","Release readiness","Team check-in","Support coverage"],b=[7,8,9,10,11,13,14,15,16,17,18,19],F=e=>e==="Day"?[new Date(2025,0,20)]:e==="Week"?Array.from({length:7},(s,l)=>new Date(2025,0,19+l)):e==="WorkWeek"?Array.from({length:5},(s,l)=>new Date(2025,0,20+l)):Array.from({length:31},(s,l)=>new Date(2025,0,l+1)),Y=(e,s,l)=>{const a=F(s),u=s==="Month"?2:24,S=a.length*u,m=Math.max(1,Math.floor(l)),v=m>=S,V=e.flatMap(t=>{const r=a.map(()=>new Set);return Array.from({length:m},(D,n)=>{const c=n<S,p=n-S,o=c?v?Math.floor(n/u):n%a.length:p%a.length,i=c?v?n%u:Math.floor(n/a.length):Math.floor(p/a.length),M=a[o];let y,h;if(c&&v)y=s==="Month"?b[(t.Id+o+i)%b.length]:i%24,h=s==="Month"?(t.Id*11+o*17+i*23)%60:[0,30,15,45][(t.Id+o+i)%4],r[o].add(y*60+h);else if(c){const g=Math.floor((m-1-o)/a.length)+1,w=Math.floor((i+.5)*24*60/g);y=Math.floor(w/60),h=w%60,r[o].add(w)}else{let g=(t.Id*31+o*53+i*137)%1440;for(;r[o].has(g);)g=(g+1)%1440;r[o].add(g),y=Math.floor(g/60),h=g%60}const W=Math.min([60,30,30,15][(t.Id+o+i)%4],60-h),C=new Date(M.getFullYear(),M.getMonth(),M.getDate(),y,h);return{Id:(t.Id-1)*m+n+1,Subject:`${f[(t.Id+o+i)%f.length]} - ${t.Text}`,StartTime:C,EndTime:new Date(C.getTime()+W*60*1e3),IsAllDay:!1,OwnerId:t.Id}})}),P=e.flatMap(t=>a.flatMap((r,D)=>t.Id===1&&r.getDate()===20||(t.Id+D)%17===0?[{Id:e.length*m+(t.Id-1)*a.length+D+1,Subject:`All-day coverage - ${t.Text}`,StartTime:new Date(r.getFullYear(),r.getMonth(),r.getDate()),EndTime:new Date(r.getFullYear(),r.getMonth(),r.getDate(),23,59),IsAllDay:!0,OwnerId:t.Id}]:[])),k=new Set(a.map(t=>t.getTime())),x=e.length*m+e.length*a.length+1,O=e.flatMap((t,r)=>Array.from({length:35},(D,n)=>{const c=new Date(2024,11,29+n);if(k.has(c.getTime())||(t.Id+n)%3!==0)return[];const p=b[(t.Id+n)%b.length],o=(t.Id*11+n*17)%60,i=new Date(c.getFullYear(),c.getMonth(),c.getDate(),p,o);return[{Id:x+r*35+n,Subject:`${f[(t.Id+n)%f.length]} - ${t.Text}`,StartTime:i,EndTime:new Date(i.getTime()+[60,30,45][(t.Id+n)%3]*60*1e3),IsAllDay:!1,OwnerId:t.Id}]}).flat());return[...V,...P,...O]},H=e=>{const s=_(e.resourceCount),l=[{name:"Owners",field:"OwnerId",title:"Owner",textField:"Text",idField:"Id",dataSource:s}],a=Y(s,e.view,e.eventsPerResource),u={allowVirtualScrolling:e.allowVirtualScrolling,overscanCount:e.overscanCount,enableLazyLoading:e.enableLazyLoading,lazyLoadingPageSize:e.lazyLoadingPageSize};return d.jsx("div",{className:"control-section",children:d.jsx("div",{className:"scheduler-control",children:d.jsxs(j,{height:"600px",width:"100%",defaultView:e.view,defaultSelectedDate:new Date(2025,0,20),eventSettings:{dataSource:a},resources:l,group:{resources:["Owners"],byDate:e.byDate},children:[d.jsx(A,{...u}),d.jsx(E,{...u}),d.jsx(R,{...u}),d.jsx($,{...u})]},`${e.view}-${e.byDate}-${e.resourceCount}-${e.eventsPerResource}`)})})},z={render:e=>d.jsx(H,{...e}),args:{view:"Week",byDate:!1,allowVirtualScrolling:!0,overscanCount:3,enableLazyLoading:!1,lazyLoadingPageSize:20,resourceCount:100,eventsPerResource:168},parameters:{controls:{include:["view","byDate","allowVirtualScrolling","overscanCount","enableLazyLoading","lazyLoadingPageSize","resourceCount","eventsPerResource"]}},argTypes:{view:{control:"select",options:["Day","Week","WorkWeek","Month"]},byDate:{control:"boolean"},allowVirtualScrolling:{control:"boolean"},overscanCount:{control:{type:"number",min:0,max:12,step:1}},enableLazyLoading:{control:"boolean"},lazyLoadingPageSize:{control:{type:"number",min:10,max:100,step:10}},resourceCount:{control:"select",options:[100,200,500,1e3]},eventsPerResource:{control:{type:"number",min:50,max:336,step:1}}}};var L,I,T;z.parameters={...z.parameters,docs:{...(L=z.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (args: VirtualizationOptions) => <CustomizableVirtualizationDemo {...args} />,
  args: {
    view: 'Week',
    byDate: false,
    allowVirtualScrolling: true,
    overscanCount: 3,
    enableLazyLoading: false,
    lazyLoadingPageSize: 20,
    resourceCount: 100,
    eventsPerResource: 168
  },
  parameters: {
    controls: {
      include: ['view', 'byDate', 'allowVirtualScrolling', 'overscanCount', 'enableLazyLoading', 'lazyLoadingPageSize', 'resourceCount', 'eventsPerResource']
    }
  },
  argTypes: {
    view: {
      control: 'select',
      options: ['Day', 'Week', 'WorkWeek', 'Month']
    },
    byDate: {
      control: 'boolean'
    },
    allowVirtualScrolling: {
      control: 'boolean'
    },
    overscanCount: {
      control: {
        type: 'number',
        min: 0,
        max: 12,
        step: 1
      }
    },
    enableLazyLoading: {
      control: 'boolean'
    },
    lazyLoadingPageSize: {
      control: {
        type: 'number',
        min: 10,
        max: 100,
        step: 10
      }
    },
    resourceCount: {
      control: 'select',
      options: [100, 200, 500, 1000]
    },
    eventsPerResource: {
      control: {
        type: 'number',
        min: 50,
        max: 336,
        step: 1
      }
    }
  }
}`,...(T=(I=z.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};const Q=["CustomizableVirtualizationOptions"];export{z as CustomizableVirtualizationOptions,Q as __namedExportsOrder,K as default};
