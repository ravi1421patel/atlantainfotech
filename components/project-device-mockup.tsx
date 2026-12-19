"use client";

import React from "react";

type Props = { title: string; category: string; variant: number; stack: string[] };
type ScreenConfig = {
  kind: string; brand: string; nav: string[]; eyebrow: string; heading: string;
  subheading: string; action: string; stats: [string, string][];
  desktopTitle: string; desktopItems: [string, string, string][];
  tabletTitle: string; tabletItems: [string, string][];
  mobileTitle: string; mobileSub: string; mobileAction: string;
  accent: string;
};

function getScreen(title: string, category: string): ScreenConfig {
  const value = (title + " " + category).toLowerCase();
  if (/ecommerce|e-commerce|shop|store|marketplace/.test(value)) return {
    kind:"commerce",brand:"NOVA SHOP",nav:["Shop","Categories","New arrivals","Orders"],eyebrow:"THE COLLECTION",heading:"Find your next favourite.",subheading:"A considered shopping experience, from discovery to checkout.",action:"Shop collection",
    stats:[["1,284","Products"],["4.9/5","Customer rating"],["24h","Dispatch"]],
    desktopTitle:"Featured products",desktopItems:[["Everyday sneakers","₹2,499","NEW"],["Minimal watch","₹3,899","POPULAR"],["Travel backpack","₹1,799","SALE"]],
    tabletTitle:"Shop by category",tabletItems:[["Footwear","124 items"],["Accessories","86 items"],["Essentials","52 items"]],
    mobileTitle:"Everyday sneakers",mobileSub:"Lightweight comfort · ₹2,499",mobileAction:"Add to bag",accent:"#e58a55"
  };
  if (/health|patient|clinic|medical|doctor/.test(value)) return {
    kind:"health",brand:"CAREPLUS",nav:["Overview","Appointments","Records","Messages"],eyebrow:"YOUR CARE, CONNECTED",heading:"A clearer view of your health.",subheading:"Appointments, care plans and important information in one place.",action:"Book appointment",
    stats:[["02","Upcoming visits"],["08:30 AM","Next appointment"],["04","Care reminders"]],
    desktopTitle:"Upcoming appointments",desktopItems:[["Dr. Meera Shah","Today · 10:30 AM","CONFIRMED"],["Annual check-up","24 June · 11:00 AM","SCHEDULED"],["Care plan review","28 June · 02:15 PM","PENDING"]],
    tabletTitle:"Your care plan",tabletItems:[["Medication","On schedule"],["Daily activity","In progress"],["Next check-up","24 June"]],
    mobileTitle:"Appointment confirmed",mobileSub:"Dr. Meera Shah · Today, 10:30 AM",mobileAction:"View appointment",accent:"#269b88"
  };
  if (/education|learning|quiz|school|student|course/.test(value)) return {
    kind:"learning",brand:"LEARNHUB",nav:["My learning","Courses","Assignments","Progress"],eyebrow:"YOUR LEARNING SPACE",heading:"Make progress, one lesson at a time.",subheading:"Courses, practice and learning milestones designed around you.",action:"Continue learning",
    stats:[["08","Active courses"],["76%","Average progress"],["12","Lessons completed"]],
    desktopTitle:"Continue learning",desktopItems:[["Mathematics · Module 4","12 lessons","IN PROGRESS"],["Science · Unit 2","08 lessons","CONTINUE"],["English communication","06 lessons","NEW"]],
    tabletTitle:"Your learning plan",tabletItems:[["Mathematics","76% complete"],["Science","42% complete"],["English","3 lessons left"]],
    mobileTitle:"Daily practice",mobileSub:"5 questions · About 8 minutes",mobileAction:"Start quiz",accent:"#7c69d8"
  };
  if (/travel|trip|tour|booking|hotel/.test(value)) return {
    kind:"travel",brand:"WAYFARER",nav:["Discover","My trips","Saved places","Bookings"],eyebrow:"PLAN YOUR NEXT JOURNEY",heading:"The world, a little closer.",subheading:"Build itineraries, save places and keep every trip detail together.",action:"Explore destinations",
    stats:[["03","Upcoming trips"],["12","Saved places"],["06","Trip activities"]],
    desktopTitle:"Your upcoming journey",desktopItems:[["Ahmedabad → Jaipur","18–22 July","CONFIRMED"],["Stay · The Heritage House","4 nights","BOOKED"],["City walking tour","20 July · 9 AM","SAVED"]],
    tabletTitle:"Trip itinerary",tabletItems:[["Day 1","Arrival & check-in"],["Day 2","Old city exploration"],["Day 3","Local experiences"]],
    mobileTitle:"Your Jaipur trip",mobileSub:"18–22 July · 4 nights",mobileAction:"Open itinerary",accent:"#d28b48"
  };
  if (/fitness|wellness|workout|gym/.test(value)) return {
    kind:"fitness",brand:"PULSE",nav:["Today","Workouts","Nutrition","Progress"],eyebrow:"YOUR DAILY MOMENTUM",heading:"Small steps. Stronger habits.",subheading:"Workouts, activity goals and progress in one motivating space.",action:"Start workout",
    stats:[["7,840","Steps today"],["32 min","Active time"],["04","Day streak"]],
    desktopTitle:"Weekly activity",desktopItems:[["Strength training","Today · 35 min","COMPLETED"],["Evening walk","Today · 20 min","UP NEXT"],["Mobility routine","Tomorrow · 15 min","PLANNED"]],
    tabletTitle:"Today's goals",tabletItems:[["Movement","78% of goal"],["Hydration","5 of 8 glasses"],["Workout","Completed"]],
    mobileTitle:"Your daily goal",mobileSub:"7,840 of 10,000 steps",mobileAction:"View progress",accent:"#49a879"
  };
  if (/news|magazine|blog|editorial/.test(value)) return {
    kind:"editorial",brand:"THE DAILY",nav:["Latest","World","Business","Technology"],eyebrow:"THE STORIES THAT MATTER",heading:"Stay informed. See the bigger picture.",subheading:"A clean editorial experience for discovering trusted stories and perspectives.",action:"Read latest stories",
    stats:[["24","New stories"],["08","Topics"],["05 min","Daily briefing"]],
    desktopTitle:"Top stories",desktopItems:[["The ideas shaping tomorrow","Technology · 6 min read","FEATURED"],["Markets and the bigger picture","Business · 4 min read","LATEST"],["A changing world","World · 7 min read","EDITOR'S PICK"]],
    tabletTitle:"Explore sections",tabletItems:[["Technology","Latest analysis"],["Business","Market updates"],["Culture","People & ideas"]],
    mobileTitle:"The morning briefing",mobileSub:"Your essential stories in five minutes.",mobileAction:"Read briefing",accent:"#c66c54"
  };
  if (/supply|inventory|procurement|shipment|warehouse/.test(value)) return {
    kind:"supply",brand:"NEXUS OPS",nav:["Control tower","Inventory","Shipments","Suppliers"],eyebrow:"OPERATIONS CONTROL",heading:"Keep every moving part in sync.",subheading:"A connected workspace for inventory, procurement and shipment visibility.",action:"View operations",
    stats:[["1,248","Active SKUs"],["86","Open shipments"],["97.4%","On-time delivery"]],
    desktopTitle:"Shipment activity",desktopItems:[["SHP-2048 · Mumbai","In transit · 82%","ON TRACK"],["SHP-2049 · Delhi","Dispatch today","PROCESSING"],["SHP-2050 · Pune","Arriving tomorrow","ON ROUTE"]],
    tabletTitle:"Inventory snapshot",tabletItems:[["In stock","8,420 units"],["Low stock","24 products"],["Purchase orders","16 open"]],
    mobileTitle:"Shipment SHP-2048",mobileSub:"Mumbai distribution · In transit",mobileAction:"Track shipment",accent:"#d19b43"
  };
  if (/support|ticket|helpdesk|service desk/.test(value)) return {
    kind:"support",brand:"HELPNEST",nav:["Inbox","My tickets","Customers","Knowledge base"],eyebrow:"CUSTOMER SUPPORT",heading:"Every conversation, moving forward.",subheading:"A focused workspace for support teams and customer conversations.",action:"Create ticket",
    stats:[["28","Open tickets"],["06","Waiting reply"],["94%","Satisfaction"]],
    desktopTitle:"Priority ticket queue",desktopItems:[["#TK-2048 · Login assistance","Aarav Patel · 12 min ago","HIGH"],["#TK-2047 · Order update","Mia Shah · 28 min ago","OPEN"],["#TK-2046 · Billing query","Noah Mehta · 1 hr ago","NORMAL"]],
    tabletTitle:"Team workload",tabletItems:[["Assigned to me","08 tickets"],["Unassigned","04 tickets"],["Resolved today","16 tickets"]],
    mobileTitle:"Ticket #TK-2048",mobileSub:"Login assistance · Awaiting response",mobileAction:"Reply to customer",accent:"#3d8eaf"
  };
  if (/finance|budget|expense|personal finance|payment/.test(value)) return {
    kind:"finance",brand:"PENNYWISE",nav:["Overview","Transactions","Budgets","Reports"],eyebrow:"MONEY, MADE CLEAR",heading:"Understand where it goes.",subheading:"A calmer way to track spending, plan budgets and build better habits.",action:"Add transaction",
    stats:[["₹48,250","Monthly budget"],["₹31,840","Spent so far"],["₹16,410","Available"]],
    desktopTitle:"Recent transactions",desktopItems:[["Groceries · Fresh Market","Today · ₹1,240","DEBIT"],["Monthly salary","01 June · ₹62,000","CREDIT"],["Electricity bill","29 May · ₹1,850","PAID"]],
    tabletTitle:"Budget categories",tabletItems:[["Food & groceries","68% used"],["Transport","42% used"],["Utilities","55% used"]],
    mobileTitle:"Monthly spending",mobileSub:"₹31,840 spent of ₹48,250 budget",mobileAction:"View transactions",accent:"#269b83"
  };
  if (/analytics|business intelligence|dashboard|reporting/.test(value)) return {
    kind:"analytics",brand:"INSIGHTIQ",nav:["Overview","Reports","Data sources","Segments"],eyebrow:"DATA INTO DECISIONS",heading:"See what is moving your business.",subheading:"Bring key metrics, reports and trends into one decision-ready view.",action:"Explore reports",
    stats:[["₹8.4L","Revenue"],["12.8%","Growth"],["3,842","Active users"]],
    desktopTitle:"Performance insights",desktopItems:[["Revenue overview","+12.8% vs last month","GROWING"],["Customer acquisition","842 new customers","ON TRACK"],["Conversion rate","4.82% this month","IMPROVING"]],
    tabletTitle:"Key performance indicators",tabletItems:[["Revenue","₹8.4L"],["Conversion","4.82%"],["Retention","68.2%"]],
    mobileTitle:"Business at a glance",mobileSub:"Revenue is up 12.8% this month.",mobileAction:"Open insights",accent:"#547de0"
  };
  if (/delivery|food|grocery|restaurant|ordering/.test(value)) return {
    kind:"delivery",brand:"FRESHBASKET",nav:["Discover","Restaurants","My orders","Offers"],eyebrow:"GOOD FOOD, RIGHT ON TIME",heading:"Your favourites, delivered.",subheading:"Browse menus, build your order and follow every delivery update.",action:"Browse menu",
    stats:[["25–35 min","Delivery"],["4.8/5","Local rating"],["120+","Places nearby"]],
    desktopTitle:"Popular near you",desktopItems:[["Farmhouse pizza","Freshly baked · ₹349","POPULAR"],["Garden salad bowl","Fresh greens · ₹229","HEALTHY"],["Classic burger combo","Made to order · ₹279","FAVOURITE"]],
    tabletTitle:"Browse categories",tabletItems:[["Pizza & pasta","42 places"],["Healthy bowls","28 places"],["Desserts","36 places"]],
    mobileTitle:"Your order is on its way",mobileSub:"Order #FB2048 · Arriving in 18 min",mobileAction:"Track order",accent:"#e17d42"
  };
  if (/productivity|task|project management|team manager/.test(value)) return {
    kind:"productivity",brand:"TASKFLOW",nav:["My day","Projects","Calendar","Team"],eyebrow:"MAKE ROOM FOR FOCUS",heading:"Your work, in a better flow.",subheading:"Plan priorities, coordinate tasks and keep your team moving.",action:"Create a task",
    stats:[["12","Tasks this week"],["04","In progress"],["86%","On schedule"]],
    desktopTitle:"Project workspace",desktopItems:[["Website redesign","Design review · 3 tasks","IN PROGRESS"],["Mobile release","QA sign-off · 2 tasks","ON TRACK"],["Client onboarding","Kick-off · 1 task","UP NEXT"]],
    tabletTitle:"Your day",tabletItems:[["09:30","Design review"],["11:00","Team stand-up"],["14:00","Project planning"]],
    mobileTitle:"Today's priorities",mobileSub:"4 tasks · 2 completed",mobileAction:"View my tasks",accent:"#7564c9"
  };
  if (/android|mobile app|rewards app/.test(value)) return {
    kind:"android",brand:"DAILY EARN",nav:["Discover","Learn","Play","Rewards"],eyebrow:"PLAY · LEARN · GROW",heading:"Make every day a little more rewarding.",subheading:"A friendly mobile experience for daily activities, learning and rewards.",action:"Explore activities",
    stats:[["Daily","Activities"],["5 min","Quick lessons"],["Your pace","Progress"]],desktopTitle:"Explore activities",desktopItems:[["Daily quiz","5 questions · General knowledge","READY"],["Quick challenge","A short daily activity","NEW"],["Reward history","Your earned points","VIEW"]],
    tabletTitle:"Choose an activity",tabletItems:[["Daily quiz","Test your knowledge"],["Quick games","Play a short round"],["Rewards","See your progress"]],mobileTitle:"Your daily challenge",mobileSub:"A quick activity to get started.",mobileAction:"Start challenge",accent:"#e6a62f"
  };
  if (/web development|corporate website|business website|website/.test(value)) return {
    kind:"web",brand:"ATLANTA INFOTECH",nav:["Home","Services","About","Contact"],eyebrow:"DIGITAL EXPERIENCES THAT WORK",heading:"Build your next great website.",subheading:"Responsive, accessible and search-friendly websites shaped around your business.",action:"Explore services",
    stats:[["Responsive","Every screen"],["Fast","Performance minded"],["Clear","User journeys"]],desktopTitle:"Explore our services",desktopItems:[["Web development","Websites and web applications","EXPLORE"],["E-commerce","Shopping experiences","EXPLORE"],["UI/UX design","Thoughtful product interfaces","EXPLORE"]],
    tabletTitle:"Services at a glance",tabletItems:[["Web development","Modern websites"],["E-commerce","Online stores"],["UI/UX design","Product experiences"]],mobileTitle:"A better web experience",mobileSub:"Clear design. Useful functionality. Responsive by default.",mobileAction:"View services",accent:"#2878e8"
  };
  if (/crm|customer relationship|sales pipeline/.test(value)) return {
    kind:"crm",brand:"CUSTOMERHUB",nav:["Leads","Contacts","Companies","Deals"],eyebrow:"CUSTOMER RELATIONSHIP MANAGEMENT",heading:"Every customer conversation, in context.",subheading:"Keep lead details, follow-ups and sales opportunities connected.",action:"Add a lead",
    stats:[["New leads","Lead inbox"],["Follow-ups","Today's tasks"],["Opportunities","Sales pipeline"]],desktopTitle:"Sales pipeline",desktopItems:[["New enquiry","Website form · Today","NEW"],["Product discussion","Follow-up scheduled","FOLLOW-UP"],["Proposal review","Shared with prospect","IN REVIEW"]],
    tabletTitle:"Customer workspace",tabletItems:[["Lead profile","Contact & source"],["Activity timeline","Calls and notes"],["Open opportunity","Next follow-up"]],mobileTitle:"Lead follow-up",mobileSub:"Review the conversation and next action.",mobileAction:"Open lead",accent:"#18a6b5"
  };
  if (/erp|enterprise resource|business management/.test(value)) return {
    kind:"erp",brand:"BIZERP",nav:["Operations","Inventory","Purchasing","Finance"],eyebrow:"CONNECTED BUSINESS OPERATIONS",heading:"Bring everyday operations together.",subheading:"Coordinate inventory, purchasing, orders and finance in one connected workflow.",action:"View operations",
    stats:[["Stock","Inventory"],["Orders","Purchasing"],["Invoices","Finance"]],desktopTitle:"Operations workflow",desktopItems:[["Purchase request","Awaiting approval","REVIEW"],["Stock transfer","Warehouse to branch","IN PROGRESS"],["Customer order","Ready for fulfilment","READY"]],
    tabletTitle:"Business modules",tabletItems:[["Inventory","Stock and transfers"],["Purchasing","Requests and vendors"],["Finance","Invoices and payments"]],mobileTitle:"Operations update",mobileSub:"Review a pending task in your workflow.",mobileAction:"View task",accent:"#e49a35"
  };
  return {
    kind:"business",brand:"ATLANTA WORKSPACE",nav:["Overview","Projects","Team","Reports"],eyebrow:"A BETTER WAY TO WORK",heading:"Everything connected. Work moving forward.",subheading:"A responsive digital workspace shaped around real business workflows.",action:"Explore workspace",
    stats:[["2,480","Active users"],["94.8%","Completion"],["128","New records"]],
    desktopTitle:"Workspace overview",desktopItems:[["Project Alpha","Updated 12 min ago","ACTIVE"],["Client onboarding","Updated 1 hr ago","IN REVIEW"],["Quarterly report","Updated yesterday","READY"]],
    tabletTitle:"Your workspace",tabletItems:[["Active projects","12 in progress"],["Team updates","08 new items"],["Upcoming tasks","06 due soon"]],
    mobileTitle:"Your daily overview",mobileSub:"Your projects and updates at a glance.",mobileAction:"Open workspace",accent:"#3478d4"
  };
}

export default function ProjectDeviceMockup({title,category,variant,stack}:Props){
 const screen=getScreen(title,category);
 return <div className={"device-mockup mock-"+screen.kind} data-variant={variant%6} style={{"--mock-accent":screen.accent} as React.CSSProperties}>
  <div className="device-phone"><div className="device-phone-screen mock-phone-screen">
   <div className="mock-status"><span>9:41</span><span>● ● ▰</span></div>
   <div className="mock-mobile-brand">{screen.brand}</div>
   <div className="mock-mobile-kicker">{screen.eyebrow}</div>
   <div className="mock-mobile-title">{screen.mobileTitle}</div>
   <div className="mock-mobile-sub">{screen.mobileSub}</div>
   <div className="mock-mobile-feature"><span>{screen.kind==="commerce"?"NEW":screen.kind==="travel"?"TRIP":screen.kind==="learning"?"LESSON":screen.kind==="health"?"CARE":screen.kind==="editorial"?"TOP STORY":"TODAY"}</span><b>{screen.stats[0][0]}</b><small>{screen.stats[0][1]}</small></div>
   <div className="mock-mobile-action">{screen.mobileAction}<b>→</b></div>
   <div className="mock-mobile-tabs"><i/><i/><i/><i/></div>
  </div></div>
  <div className="device-laptop"><div className="device-laptop-screen mock-laptop-screen">
   <div className="device-browser"><span/><span/><span/><small>{screen.brand.toLowerCase().replaceAll(" ","")}.app</small></div>
   <div className={"mock-desktop "+(["commerce","health","learning","android","web"].includes(screen.kind)?"mock-desktop-public":"")}>
    {["commerce","health","learning","android","web"].includes(screen.kind) ? <div className="mock-public-page">
      <header className="mock-public-nav"><b>{screen.brand}</b><nav>{screen.nav.slice(0,4).map(item=><span key={item}>{item}</span>)}</nav><button>{screen.action}</button></header>
      <section className="mock-public-hero"><div><small>{screen.eyebrow}</small><h2>{screen.heading}</h2><p>{screen.subheading}</p><button>{screen.action} →</button></div><div className="mock-public-art"><span>{screen.kind==="commerce"?"NEW COLLECTION":screen.kind==="health"?"CARE, CONNECTED":screen.kind==="learning"?"LEARN SOMETHING NEW":screen.kind==="android"?"DAILY CHALLENGE":"YOUR DIGITAL PRESENCE"}</span><div className="mock-public-art-shapes"><i/><i/><i/></div></div></section>
      <section className="mock-public-products"><div className="mock-public-section-title"><b>{screen.desktopTitle}</b><span>View all →</span></div><div className="mock-public-product-grid">{screen.desktopItems.map(([name,detail,status],i)=><article key={name}><div className="mock-public-product-art"><i/><i/></div><b>{name}</b><small>{detail}</small><em>{status}</em></article>)}</div></section>
    </div> : <><aside className="mock-sidebar"><b>{screen.brand}</b>{screen.nav.map((item,i)=><span className={i===0?"active":""} key={item}>{item}</span>)}<small>{screen.kind==="crm"?"SALES WORKSPACE":screen.kind==="erp"?"OPERATIONS":"WORKSPACE"}</small></aside>
    <div className="mock-main">
     <div className="mock-topbar"><div><small>{screen.eyebrow}</small><b>{screen.heading}</b></div><button>{screen.action}</button></div>
     <div className="mock-stats">{screen.stats.map(([value,label])=><div key={label}><small>{label}</small><b>{value}</b><i/></div>)}</div>
     <div className="mock-content">
      <div className="mock-feature-panel"><small>{screen.desktopTitle}</small><div className="mock-feature-art"><i/><i/><i/></div><b>{screen.subheading}</b></div>
      <div className="mock-activity"><b>{screen.kind==="crm"?"Recent customer activity":screen.kind==="erp"?"Workflow queue":"Recent activity"}</b>{screen.desktopItems.map(([name,detail,status])=><div key={name}><span><b>{name}</b><small>{detail}</small></span><em>{status}</em></div>)}</div>
     </div>
    </div></>}
   </div>
  </div><div className="device-laptop-base"/></div>
  <div className="device-tablet"><div className="device-tablet-screen mock-tablet-screen">
   <div className="mock-tablet-top"><b>{screen.brand}</b><span>{screen.nav[1]}</span><i>•••</i></div>
   <small className="mock-tablet-kicker">{screen.eyebrow}</small><h4>{screen.tabletTitle}</h4>
   <div className="mock-tablet-cards">{screen.tabletItems.map(([name,detail])=><div key={name}><b>{name}</b><small>{detail}</small><i/></div>)}</div>
   <div className="mock-tablet-footer"><span>{screen.action}</span><b>→</b></div>
   <small className="mock-tablet-stack">{stack.slice(0,3).join(" · ")}</small>
  </div></div>
 </div>;
}
