import{j as r}from"./index-DlC1yEB1.js";import{S as Ae,M as He,Y as Qe}from"./agenda-view-C-pb_S7W.js";import"./index-D5jfS-9e.js";import"./recurrence-editor-LvAA4hPE.js";/* empty css               */import"./index-lf5wH9A6.js";const Ve=[{id:1,subject:"Team stand-up",startTime:new Date(2026,9,14,9,0),endTime:new Date(2026,9,14,9,30),ownerId:1},{id:2,subject:"Design review",startTime:new Date(2026,9,14,11,0),endTime:new Date(2026,9,14,12,0),ownerId:2},{id:3,subject:"Release planning",startTime:new Date(2026,9,14,14,0),endTime:new Date(2026,9,14,15,30),ownerId:1},{id:4,subject:"Company offsite",startTime:new Date(2026,9,20),endTime:new Date(2026,9,23),isAllDay:!0,ownerId:2},{id:5,subject:"Quarterly review",startTime:new Date(2026,0,12,10,0),endTime:new Date(2026,0,12,11,0),ownerId:1},{id:6,subject:"Product launch",startTime:new Date(2026,5,3,9,0),endTime:new Date(2026,5,3,17,0),ownerId:2},{id:7,subject:"Maintenance window",startTime:new Date(2026,9,26,10,0),endTime:new Date(2026,9,26,12,0),isBlock:!0}],ze=[{name:"Owners",title:"Owner",field:"ownerId",idField:"id",textField:"text",dataSource:[{id:1,text:"Alice"},{id:2,text:"Bob"}]}],Be=e=>{const{selectedDate:w,showWeekNumber:Te,showWeekend:Ce,workDays:Ye,readOnly:je,minDate:Re,maxDate:Ne,height:Ee,withEvents:Fe,withResources:y,onMoreEventsClick:Ie,...Pe}=e;return r.jsx("div",{className:"control-section",children:r.jsx("div",{className:"scheduler-control",children:r.jsxs(Ae,{height:Ee??"700px",width:"100%",defaultView:"Year",defaultSelectedDate:w??new Date(2026,9,14),showWeekNumber:Te,showWeekend:Ce,workDays:Ye,readOnly:je,minDate:Re,maxDate:Ne,eventSettings:{dataSource:Fe===!1?[]:Ve},resources:y?ze:void 0,group:y?{resources:["Owners"]}:void 0,onMoreEventsClick:Ie,children:[r.jsx(He,{}),r.jsx(Qe,{...Pe})]})})})},Ke={title:"Scheduler/Year",component:Be,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{monthsCount:{control:{type:"number",min:1,max:36}},firstMonthOfYear:{control:{type:"number",min:0,max:11}},interval:{control:{type:"number",min:1,max:3}},firstDayOfWeek:{control:{type:"number",min:0,max:6}},showWeekNumber:{control:"boolean"},showWeekend:{control:"boolean"},readOnly:{control:"boolean"}}},t={name:"Default (calendar year)",args:{monthsCount:12,firstMonthOfYear:0,firstDayOfWeek:0}},a={name:"Date without events",args:{withEvents:!1}},s={name:"Fiscal year (firstMonthOfYear 3)",args:{firstMonthOfYear:3,selectedDate:new Date(2027,0,14)}},n={name:"monthsCount 3",args:{monthsCount:3}},o={name:"monthsCount 16",args:{monthsCount:16}},i={name:"interval 2 (24 months)",args:{interval:2}},c={name:"Monday start with week numbers",args:{firstDayOfWeek:1,showWeekNumber:!0}},d={name:"Work week (showWeekend false)",args:{showWeekend:!1,workDays:[1,2,3,4,5],firstDayOfWeek:1,showWeekNumber:!0}},m={name:"minDate and maxDate",args:{minDate:new Date(2026,5,1),maxDate:new Date(2026,10,15)}},l={name:"readOnly",args:{readOnly:!0}},p={name:"Resources (one aggregate marker per date)",args:{withResources:!0}},u={name:"Cell template",args:{cell:({date:e,type:w})=>e.getDate()===1?r.jsx("span",{style:{fontSize:9},title:w,children:"1st"}):null}},h={name:"Month header template",args:{monthHeader:({date:e})=>r.jsxs("span",{style:{color:e.getMonth()%3===0?"#c2185b":void 0},children:[e.toLocaleString("en-US",{month:"short"})," ",e.getFullYear()]})}};var g,D,f,k,v;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Default (calendar year)',
  args: {
    monthsCount: 12,
    firstMonthOfYear: 0,
    firstDayOfWeek: 0
  }
}`,...(f=(D=t.parameters)==null?void 0:D.docs)==null?void 0:f.source},description:{story:"2026: 12 month grids. 14 and 20-22 October have events; click one to see them. 26 October has only a block event, so no marker.",...(v=(k=t.parameters)==null?void 0:k.docs)==null?void 0:v.description}}};var b,x,W,S,M;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Date without events',
  args: {
    withEvents: false
  }
}`,...(W=(x=a.parameters)==null?void 0:x.docs)==null?void 0:W.source},description:{story:'Click a date without events: the popup shows "There are no events scheduled on this day." and onMoreEventsClick receives data [].',...(M=(S=a.parameters)==null?void 0:S.docs)==null?void 0:M.description}}};var O,T,C,Y,j;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Fiscal year (firstMonthOfYear 3)',
  args: {
    firstMonthOfYear: 3,
    selectedDate: new Date(2027, 0, 14)
  }
}`,...(C=(T=s.parameters)==null?void 0:T.docs)==null?void 0:C.source},description:{story:"April to March; 14 Jan 2027 shows April 2026 to March 2027. Previous and next move by 12 months.",...(j=(Y=s.parameters)==null?void 0:Y.docs)==null?void 0:j.description}}};var R,N,E,F,I;n.parameters={...n.parameters,docs:{...(R=n.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'monthsCount 3',
  args: {
    monthsCount: 3
  }
}`,...(E=(N=n.parameters)==null?void 0:N.docs)==null?void 0:E.source},description:{story:"Any count other than 12 starts at the selected month. Previous and next move by 3 months.",...(I=(F=n.parameters)==null?void 0:F.docs)==null?void 0:I.description}}};var P,A,H,Q,V;o.parameters={...o.parameters,docs:{...(P=o.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'monthsCount 16',
  args: {
    monthsCount: 16
  }
}`,...(H=(A=o.parameters)==null?void 0:A.docs)==null?void 0:H.source},description:{story:"Sixteen months from October 2026: there is no upper limit.",...(V=(Q=o.parameters)==null?void 0:Q.docs)==null?void 0:V.description}}};var z,B,L,U,_;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'interval 2 (24 months)',
  args: {
    interval: 2
  }
}`,...(L=(B=i.parameters)==null?void 0:B.docs)==null?void 0:L.source},description:{story:"Two years: 24 grids.",...(_=(U=i.parameters)==null?void 0:U.docs)==null?void 0:_.description}}};var J,q,G,K,X;c.parameters={...c.parameters,docs:{...(J=c.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Monday start with week numbers',
  args: {
    firstDayOfWeek: 1,
    showWeekNumber: true
  }
}`,...(G=(q=c.parameters)==null?void 0:q.docs)==null?void 0:G.source},description:{story:"Monday start and a week-number column.",...(X=(K=c.parameters)==null?void 0:K.docs)==null?void 0:X.description}}};var Z,$,ee,re,te;d.parameters={...d.parameters,docs:{...(Z=d.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Work week (showWeekend false)',
  args: {
    showWeekend: false,
    workDays: [1, 2, 3, 4, 5],
    firstDayOfWeek: 1,
    showWeekNumber: true
  }
}`,...(ee=($=d.parameters)==null?void 0:$.docs)==null?void 0:ee.source},description:{story:"showWeekend false with workDays Monday to Friday: each month grid has five columns. Work-day cells have the work-day background.",...(te=(re=d.parameters)==null?void 0:re.docs)==null?void 0:te.description}}};var ae,se,ne,oe,ie;m.parameters={...m.parameters,docs:{...(ae=m.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'minDate and maxDate',
  args: {
    minDate: new Date(2026, 5, 1),
    maxDate: new Date(2026, 10, 15)
  }
}`,...(ne=(se=m.parameters)==null?void 0:se.docs)==null?void 0:ne.source},description:{story:"Dates outside minDate and maxDate are dimmed and inert, and show no marker.",...(ie=(oe=m.parameters)==null?void 0:oe.docs)==null?void 0:ie.description}}};var ce,de,me,le,pe;l.parameters={...l.parameters,docs:{...(ce=l.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'readOnly',
  args: {
    readOnly: true
  }
}`,...(me=(de=l.parameters)==null?void 0:de.docs)==null?void 0:me.source},description:{story:"The popup and event details stay viewable; creating from a cell (double-click) is blocked.",...(pe=(le=l.parameters)==null?void 0:le.docs)==null?void 0:pe.description}}};var ue,he,we,ye,ge;p.parameters={...p.parameters,docs:{...(ue=p.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  name: 'Resources (one aggregate marker per date)',
  args: {
    withResources: true
  }
}`,...(we=(he=p.parameters)==null?void 0:he.docs)==null?void 0:we.source},description:{story:"Resource grouping does not change the layout: one marker per date, counting every resource.",...(ge=(ye=p.parameters)==null?void 0:ye.docs)==null?void 0:ge.description}}};var De,fe,ke,ve,be;u.parameters={...u.parameters,docs:{...(De=u.parameters)==null?void 0:De.docs,source:{originalSource:`{
  name: 'Cell template',
  args: {
    cell: ({
      date,
      type
    }: SchedulerCellProps) => date.getDate() === 1 ? <span style={{
      fontSize: 9
    }} title={type}>1st</span> : null
  }
}`,...(ke=(fe=u.parameters)==null?void 0:fe.docs)==null?void 0:ke.source},description:{story:'The cell template receives type "yearCell".',...(be=(ve=u.parameters)==null?void 0:ve.docs)==null?void 0:be.description}}};var xe,We,Se,Me,Oe;h.parameters={...h.parameters,docs:{...(xe=h.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: 'Month header template',
  args: {
    monthHeader: ({
      date
    }: SchedulerMonthHeaderProps) => <span style={{
      color: date.getMonth() % 3 === 0 ? '#c2185b' : undefined
    }}>\r
                {date.toLocaleString('en-US', {
        month: 'short'
      })} {date.getFullYear()}\r
            </span>
  }
}`,...(Se=(We=h.parameters)==null?void 0:We.docs)==null?void 0:Se.source},description:{story:"The month title template receives the first day of the month and the first day of the next month (exclusive). The grid keeps its standard accessible name.",...(Oe=(Me=h.parameters)==null?void 0:Me.docs)==null?void 0:Oe.description}}};const Xe=["DefaultYear","DateWithoutEvents","FiscalYear","Quarter","SixteenMonths","TwoYears","MondayStartWithWeekNumbers","WorkWeek","MinMaxDate","ReadOnly","WithResources","CellTemplate","MonthHeaderTemplate"];export{u as CellTemplate,a as DateWithoutEvents,t as DefaultYear,s as FiscalYear,m as MinMaxDate,c as MondayStartWithWeekNumbers,h as MonthHeaderTemplate,n as Quarter,l as ReadOnly,o as SixteenMonths,i as TwoYears,p as WithResources,d as WorkWeek,Xe as __namedExportsOrder,Ke as default};
