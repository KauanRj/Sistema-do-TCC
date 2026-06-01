import { useState, useEffect, useContext, createContext, useCallback, useMemo } from "react";
import {
  LayoutDashboard, ShoppingBag, Users, UtensilsCrossed, Tag, BarChart3, Settings,
  Home, Menu, Heart, User, ShoppingCart, Bell, Search, LogOut, ChevronLeft, ChevronRight,
  Plus, Trash2, Edit2, Eye, CheckCircle, XCircle, Clock, Truck, Package, Star,
  CreditCard, Banknote, Smartphone, DollarSign, TrendingUp, TrendingDown, AlertCircle,
  MapPin, Phone, Mail, Calendar, Filter, ArrowRight, ChevronDown, X, Save,
  Flame, Award, Percent, Gift, RefreshCw, Lock, Coffee, Layers, Zap, Shield,
  ToggleLeft, ToggleRight, ChevronUp, MoreVertical, Download, Printer, Send,
  MessageSquare, ThumbsUp, Bookmark, Info, Hash, Globe, Image, FileText,
  PlusCircle, MinusCircle, Check, AlertTriangle, Activity, PieChart, Target,
  Store, Bike, Wallet, Receipt, ArrowUpRight, ArrowDownRight, EllipsisVertical,
  UserCheck, UserX, Ban, RefreshCcw, SlidersHorizontal, ListFilter, Grid3X3,
  List, Sparkles, ChefHat, Leaf, Timer, Camera
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart as RPieChart,
  Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

// ─── THEMES ──────────────────────────────────────────────────────────────────
const THEMES = {
  laranja: { primary:"#F97316", secondary:"#EA580C", light:"#FFF7ED", ring:"#FDBA74", dark:"#C2410C" },
  azul:    { primary:"#3B82F6", secondary:"#2563EB", light:"#EFF6FF", ring:"#93C5FD", dark:"#1D4ED8" },
  verde:   { primary:"#16A34A", secondary:"#15803D", light:"#F0FDF4", ring:"#86EFAC", dark:"#166534" },
  roxo:    { primary:"#7C3AED", secondary:"#6D28D9", light:"#F5F3FF", ring:"#C4B5FD", dark:"#5B21B6" },
  vermelho:{ primary:"#DC2626", secondary:"#B91C1C", light:"#FEF2F2", ring:"#FCA5A5", dark:"#991B1B" },
  preto:   { primary:"#1F2937", secondary:"#111827", light:"#F9FAFB", ring:"#9CA3AF", dark:"#030712" },
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id:1,  name:"X-Burguer Clássico",  cat:"Lanches",    price:22.90, desc:"Pão brioche, hambúrguer 180g, cheddar, alface, tomate e molho especial.",  rating:4.8, sales:342, available:true,  highlight:true,  promo:null, prep:15, ings:["Pão brioche","Hambúrguer 180g","Queijo cheddar","Alface","Tomate","Molho especial"] },
  { id:2,  name:"X-Bacon Supreme",     cat:"Lanches",    price:27.90, desc:"Hambúrguer duplo, bacon crocante, cheddar derretido e molho barbecue.",      rating:4.9, sales:289, available:true,  highlight:true,  promo:10,   prep:18, ings:["Pão brioche","2x Hambúrguer","Bacon","Cheddar","Barbecue"] },
  { id:3,  name:"Chicken Crispy",      cat:"Lanches",    price:24.90, desc:"Frango empanado crocante, queijo suíço, alface americana e maionese.",       rating:4.7, sales:201, available:true,  highlight:false, promo:null, prep:20, ings:["Pão australiano","Frango empanado","Queijo suíço","Alface","Maionese"] },
  { id:4,  name:"Veggie Burguer",      cat:"Lanches",    price:23.90, desc:"Hambúrguer de grão-de-bico, queijo vegano, rúcula e homus.",                 rating:4.5, sales:98,  available:true,  highlight:false, promo:null, prep:15, ings:["Pão integral","Hambúrguer vegano","Rúcula","Homus"] },
  { id:5,  name:"X-Tudo",             cat:"Lanches",    price:32.90, desc:"Hambúrguer, ovo, bacon, presunto, 2 queijos, alface e tomate.",              rating:4.9, sales:412, available:true,  highlight:true,  promo:15,   prep:22, ings:["Pão brioche","Hambúrguer","Ovo","Bacon","Presunto","2x Queijo"] },
  { id:6,  name:"Smash Burguer",       cat:"Lanches",    price:29.90, desc:"Técnica smash, duplo queijo americano, pickle e cebola caramelizada.",       rating:4.8, sales:178, available:true,  highlight:false, promo:null, prep:18, ings:["Pão macio","2x Smash patty","Queijo americano","Pickle"] },
  { id:7,  name:"Coca-Cola 350ml",     cat:"Bebidas",    price:6.90,  desc:"Coca-Cola gelada em lata 350ml.",                                           rating:4.6, sales:520, available:true,  highlight:false, promo:null, prep:2,  ings:[] },
  { id:8,  name:"Suco de Laranja",     cat:"Bebidas",    price:9.90,  desc:"Suco de laranja natural espremido na hora, 500ml.",                         rating:4.9, sales:280, available:true,  highlight:true,  promo:null, prep:5,  ings:["Laranja natural"] },
  { id:9,  name:"Milkshake Chocolate", cat:"Bebidas",    price:16.90, desc:"Milkshake cremoso de chocolate belga com chantilly.",                       rating:4.9, sales:195, available:true,  highlight:true,  promo:null, prep:8,  ings:["Sorvete","Leite","Chocolate belga","Chantilly"] },
  { id:10, name:"Milkshake Morango",   cat:"Bebidas",    price:16.90, desc:"Milkshake de morango com calda artesanal e chantilly.",                     rating:4.7, sales:162, available:true,  highlight:false, promo:null, prep:8,  ings:["Sorvete morango","Leite","Calda artesanal"] },
  { id:11, name:"Água Mineral 500ml",  cat:"Bebidas",    price:4.90,  desc:"Água mineral sem gás 500ml.",                                               rating:4.3, sales:340, available:true,  highlight:false, promo:null, prep:1,  ings:[] },
  { id:12, name:"Suco de Açaí",        cat:"Bebidas",    price:12.90, desc:"Suco de açaí puro com guaraná, 400ml.",                                     rating:4.8, sales:143, available:true,  highlight:false, promo:null, prep:5,  ings:["Açaí","Guaraná","Gelo"] },
  { id:13, name:"Combo Família",       cat:"Combos",     price:89.90, desc:"2 X-Burguer + 2 Chicken Crispy + 4 Batatas + 4 Refrigerantes.",             rating:4.8, sales:87,  available:true,  highlight:true,  promo:20,   prep:30, ings:["2x X-Burguer","2x Chicken","4x Batata","4x Refrigerante"] },
  { id:14, name:"Combo Duplo",         cat:"Combos",     price:49.90, desc:"2 X-Bacon Supreme + 2 Batatas Médias + 2 Refrigerantes.",                   rating:4.7, sales:134, available:true,  highlight:true,  promo:null, prep:25, ings:["2x X-Bacon","2x Batata","2x Refrigerante"] },
  { id:15, name:"Combo Solo",          cat:"Combos",     price:32.90, desc:"X-Burguer + Batata Grande + Refrigerante.",                                 rating:4.6, sales:298, available:true,  highlight:false, promo:null, prep:20, ings:["X-Burguer","Batata grande","Refrigerante"] },
  { id:16, name:"Combo Kids",          cat:"Combos",     price:24.90, desc:"Mini Burguer + Batata Pequena + Suco + Brinquedo surpresa.",                 rating:4.9, sales:112, available:true,  highlight:false, promo:null, prep:15, ings:["Mini burguer","Batata pequena","Suco","Brinquedo"] },
  { id:17, name:"Sundae Chocolate",    cat:"Sobremesas", price:12.90, desc:"Sorvete de baunilha com calda quente de chocolate e granulado.",             rating:4.7, sales:156, available:true,  highlight:false, promo:null, prep:5,  ings:["Sorvete baunilha","Calda chocolate","Granulado"] },
  { id:18, name:"Torta Brownie",       cat:"Sobremesas", price:14.90, desc:"Fatia generosa de brownie com sorvete de creme.",                            rating:4.9, sales:98,  available:true,  highlight:true,  promo:null, prep:5,  ings:["Brownie artesanal","Sorvete creme","Calda chocolate"] },
  { id:19, name:"Açaí 500ml",          cat:"Sobremesas", price:18.90, desc:"Açaí cremoso com granola, banana, mel e leite condensado.",                 rating:4.8, sales:203, available:true,  highlight:false, promo:null, prep:8,  ings:["Açaí","Granola","Banana","Mel","Leite condensado"] },
  { id:20, name:"Batata Frita P",      cat:"Lanches",    price:10.90, desc:"Batata frita crocante porção pequena.",                                     rating:4.5, sales:445, available:true,  highlight:false, promo:null, prep:10, ings:["Batata","Sal","Óleo vegetal"] },
  { id:21, name:"Batata Frita G",      cat:"Lanches",    price:15.90, desc:"Batata frita crocante porção grande com molho especial.",                   rating:4.6, sales:321, available:true,  highlight:false, promo:null, prep:12, ings:["Batata","Sal","Óleo","Molho especial"] },
];
for(let i=22;i<=50;i++){
  const cats=["Lanches","Bebidas","Combos","Sobremesas"];
  PRODUCTS.push({id:i,name:`Produto ${i}`,cat:cats[i%4],price:+(10+Math.random()*30).toFixed(2),desc:`Descrição do produto ${i}. Fresco e saboroso.`,rating:+(3.5+Math.random()*1.5).toFixed(1),sales:Math.floor(Math.random()*200),available:i%7!==0,highlight:i%5===0,promo:i%6===0?10:null,prep:10+i%15,ings:[]});
}

const CLIENTS = [
  {id:1,name:"Ana Silva",email:"ana@email.com",phone:"(35) 98765-4321",orders:12,spent:487.60,since:"2024-03-15",status:"active"},
  {id:2,name:"Carlos Souza",email:"carlos@email.com",phone:"(35) 99012-3456",orders:7,spent:312.40,since:"2024-05-22",status:"active"},
  {id:3,name:"Maria Oliveira",email:"maria@email.com",phone:"(35) 97654-3210",orders:25,spent:1024.90,since:"2023-11-08",status:"active"},
  {id:4,name:"João Santos",email:"joao@email.com",phone:"(35) 98901-2345",orders:3,spent:89.70,since:"2025-01-10",status:"active"},
  {id:5,name:"Fernanda Lima",email:"fernanda@email.com",phone:"(35) 96543-2109",orders:18,spent:756.30,since:"2024-01-20",status:"active"},
  {id:6,name:"Pedro Costa",email:"pedro@email.com",phone:"(35) 95432-1098",orders:9,spent:398.50,since:"2024-07-14",status:"blocked"},
  {id:7,name:"Juliana Alves",email:"juliana@email.com",phone:"(35) 94321-0987",orders:31,spent:1389.20,since:"2023-08-03",status:"active"},
  {id:8,name:"Ricardo Mendes",email:"ricardo@email.com",phone:"(35) 93210-9876",orders:5,spent:213.60,since:"2024-10-18",status:"active"},
  {id:9,name:"Camila Rocha",email:"camila@email.com",phone:"(35) 92109-8765",orders:14,spent:589.40,since:"2024-02-27",status:"active"},
  {id:10,name:"Bruno Ferreira",email:"bruno@email.com",phone:"(35) 91098-7654",orders:2,spent:67.80,since:"2025-02-05",status:"active"},
  ...Array.from({length:10},(_,i)=>({id:i+11,name:`Cliente ${i+11}`,email:`c${i+11}@email.com`,phone:`(35) 9${9000+i}-${1000+i*3}`,orders:Math.floor(1+Math.random()*15),spent:+(50+Math.random()*600).toFixed(2),since:`202${3+Math.floor(Math.random()*2)}-0${1+Math.floor(Math.random()*9)}-${10+Math.floor(i%18)}`,status:i===4?"blocked":"active"}))
];

const STATUS_FLOW = ["Recebido","Em Preparo","Pronto","Saiu para Entrega","Entregue"];
const STATUS_COLORS = {Recebido:"#F97316","Em Preparo":"#EAB308",Pronto:"#22C55E","Saiu para Entrega":"#3B82F6",Entregue:"#8B5CF6",Cancelado:"#EF4444"};

const ORDERS = Array.from({length:30},(_,i)=>{
  const prods = PRODUCTS.slice(i%15,(i%15)+1+(i%3));
  const total = prods.reduce((s,p)=>s+p.price*(1+(i%2)),0);
  return {
    id:`#${String(1000+i).padStart(5,"0")}`,client:CLIENTS[i%10].name,clientId:(i%10)+1,
    products:prods.map(p=>({...p,qty:1+(i%2)})),total:+total.toFixed(2),
    payment:["PIX","Dinheiro","Crédito","Débito"][i%4],
    date:`2025-0${1+i%9}-${10+i%19}`,time:`${10+i%12}:${String(i*3%60).padStart(2,"0")}`,
    status:["Recebido","Em Preparo","Pronto","Saiu para Entrega","Entregue","Cancelado"][i%6],
    address:`Rua ${["das Flores","do Comércio","Brasil","Santos Dumont"][i%4]}, ${100+i*7}, ${["Centro","Jardim","Vila Nova","Alto"][i%4]}`,
    obs:i%4===0?"Sem cebola por favor":""
  };
});

const PROMOS = [
  {id:1,name:"Desconto Fim de Semana",type:"percent",value:15,start:"2025-01-01",end:"2025-12-31",active:true},
  {id:2,name:"Frete Grátis acima de R$50",type:"frete",value:0,start:"2025-06-01",end:"2025-06-30",active:true},
  {id:3,name:"X-Tudo com 15% OFF",type:"percent",value:15,start:"2025-01-01",end:"2025-12-31",active:true},
  {id:4,name:"Combo Família 20% OFF",type:"percent",value:20,start:"2025-03-01",end:"2025-09-30",active:true},
  {id:5,name:"Segunda Feliz",type:"percent",value:10,start:"2025-01-01",end:"2025-12-31",active:false},
];

const SALES_DAILY = ["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map((d,i)=>({day:d,vendas:800+Math.random()*1200,pedidos:20+Math.floor(Math.random()*40)}));
const SALES_MONTHLY = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"].map((m,i)=>({mes:m,receita:15000+Math.random()*10000,pedidos:300+Math.floor(Math.random()*200)}));
const TOP_PRODS = PRODUCTS.sort((a,b)=>b.sales-a.sales).slice(0,6).map(p=>({name:p.name.split(" ")[0],vendas:p.sales}));
const STATUS_PIE = [{name:"Entregue",value:45,color:"#8B5CF6"},{name:"Em Preparo",value:20,color:"#EAB308"},{name:"Recebido",value:15,color:"#F97316"},{name:"Saiu",value:12,color:"#3B82F6"},{name:"Cancelado",value:8,color:"#EF4444"}];

// ─── CONTEXT ─────────────────────────────────────────────────────────────────
const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

function AppProvider({children}){
  const [user,setUser]=useState(null);
  const [theme,setTheme]=useState("laranja");
  const [cart,setCart]=useState([]);
  const [favorites,setFavorites]=useState([]);
  const [page,setPage]=useState("login");
  const [toast,setToast]=useState(null);
  const [orders,setOrders]=useState(ORDERS);
  const [products,setProducts]=useState(PRODUCTS);
  const [promos,setPromos]=useState(PROMOS);
  const [sidebarOpen,setSidebarOpen]=useState(true);

  const T = THEMES[theme];

  const showToast = useCallback((msg,type="success")=>{
    setToast({msg,type});
    setTimeout(()=>setToast(null),3200);
  },[]);

  const login = useCallback((email,pass,role="client")=>{
    const u = role==="admin"
      ? {id:0,name:"Admin Master",email:"admin@lanchbox.com",role:"admin"}
      : {id:1,name:"João Cliente",email:email||"joao@email.com",role:"client"};
    setUser(u);
    setPage(role==="admin"?"admin-dashboard":"client-home");
    showToast(`Bem-vindo, ${u.name}!`);
  },[showToast]);

  const logout = useCallback(()=>{setUser(null);setCart([]);setPage("login");showToast("Até logo!","info");},[showToast]);

  const addToCart = useCallback((p)=>{
    setCart(prev=>{const ex=prev.find(i=>i.id===p.id);if(ex)return prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i);return[...prev,{...p,qty:1}];});
    showToast(`${p.name} adicionado!`);
  },[showToast]);

  const removeFromCart = useCallback((id)=>setCart(prev=>prev.filter(i=>i.id!==id)),[]);
  const updateQty = useCallback((id,qty)=>{if(qty<1){removeFromCart(id);return;}setCart(prev=>prev.map(i=>i.id===id?{...i,qty}:i));},[removeFromCart]);
  const clearCart = useCallback(()=>setCart([]),[]);
  const toggleFav = useCallback((id)=>setFavorites(prev=>prev.includes(id)?prev.filter(f=>f!==id):[...prev,id]),[]);

  const cartTotal = useMemo(()=>cart.reduce((s,i)=>s+i.price*i.qty,0),[cart]);
  const cartCount = useMemo(()=>cart.reduce((s,i)=>s+i.qty,0),[cart]);

  const [notifications,setNotifications]=useState([
    {id:1,text:"Pedido #01005 foi entregue!",read:false,time:"5 min"},
    {id:2,text:"Promoção: 15% OFF no X-Tudo hoje!",read:false,time:"1h"},
    {id:3,text:"Avalie seu último pedido.",read:true,time:"2h"},
  ]);
  const unread = useMemo(()=>notifications.filter(n=>!n.read).length,[notifications]);
  const markRead = useCallback(()=>setNotifications(p=>p.map(n=>({...n,read:true}))),[]);

  const placeOrder = useCallback((data)=>{
    const o={id:`#${String(1030+orders.length).padStart(5,"0")}`,client:user?.name||"Cliente",clientId:user?.id||1,products:cart.map(i=>({...i})),total:cartTotal+(data.delivery||6.90),payment:data.payment,date:new Date().toISOString().split("T")[0],time:new Date().toTimeString().slice(0,5),status:"Recebido",address:`${data.street}, ${data.number}, ${data.neighborhood}`,obs:data.obs||""};
    setOrders(prev=>[o,...prev]);clearCart();showToast("Pedido realizado! 🎉");setPage("client-orders");
  },[cart,cartTotal,orders.length,user,clearCart,showToast]);

  return <Ctx.Provider value={{user,login,logout,theme,T,setTheme,cart,addToCart,removeFromCart,updateQty,clearCart,cartTotal,cartCount,favorites,toggleFav,page,setPage,toast,showToast,orders,setOrders,products,setProducts,promos,setPromos,notifications,unread,markRead,sidebarOpen,setSidebarOpen,CLIENTS}}>
    {children}
  </Ctx.Provider>;
}

// ─── PRIMITIVE UI ─────────────────────────────────────────────────────────────
function Toast(){
  const {toast,T}=useApp();
  if(!toast) return null;
  const bg=toast.type==="success"?T.primary:toast.type==="error"?"#EF4444":"#3B82F6";
  return <div style={{position:"fixed",bottom:24,right:24,background:bg,color:"#fff",padding:"12px 20px",borderRadius:12,fontWeight:600,fontSize:14,zIndex:9999,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",display:"flex",alignItems:"center",gap:8,animation:"fadeSlide .3s ease"}}>
    {toast.type==="success"?<Check size={16}/>:toast.type==="error"?<AlertCircle size={16}/>:<Info size={16}/>}
    {toast.msg}
  </div>;
}

const Card = ({children,style={},onClick,hover=false})=>(
  <div onClick={onClick} style={{background:"#fff",borderRadius:16,boxShadow:"0 1px 4px rgba(0,0,0,.06)",border:"1px solid #F3F4F6",padding:20,...style,cursor:onClick?"pointer":"default",transition:hover?"transform .15s,box-shadow .15s":"none"}}
    onMouseEnter={hover&&onClick?e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.1)";}:undefined}
    onMouseLeave={hover&&onClick?e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,.06)";}:undefined}>
    {children}
  </div>
);

function Btn({children,onClick,variant="primary",size="md",disabled,icon,style={}}){
  const {T}=useApp();
  const sz={sm:{p:"6px 12px",fs:13,gap:5},md:{p:"10px 18px",fs:14,gap:6},lg:{p:"13px 22px",fs:15,gap:7}};
  const vars={
    primary:{bg:T.primary,color:"#fff",border:"none"},
    secondary:{bg:"#F3F4F6",color:"#374151",border:"none"},
    ghost:{bg:"transparent",color:T.primary,border:`1.5px solid ${T.primary}`},
    danger:{bg:"#FEF2F2",color:"#DC2626",border:"1px solid #FECACA"},
    dark:{bg:"#1F2937",color:"#fff",border:"none"},
  };
  const v=vars[variant];
  return <button onClick={disabled?undefined:onClick} disabled={disabled} style={{...sz[size]&&{padding:sz[size].p,fontSize:sz[size].fs},fontWeight:600,borderRadius:10,cursor:disabled?"not-allowed":"pointer",display:"inline-flex",alignItems:"center",gap:sz[size]?.gap||6,transition:"all .15s",opacity:disabled?.55:1,...v,...style}}
    onMouseEnter={e=>{if(!disabled)e.currentTarget.style.filter="brightness(1.08)";}}
    onMouseLeave={e=>{e.currentTarget.style.filter="";}}
  >
    {icon&&<span style={{display:"flex"}}>{icon}</span>}
    {children}
  </button>;
}

function Input({label,type="text",value,onChange,placeholder,error,icon,style={}}){
  return <div style={{marginBottom:14,...style}}>
    {label&&<label style={{display:"block",fontSize:13,fontWeight:600,color:"#374151",marginBottom:5}}>{label}</label>}
    <div style={{position:"relative"}}>
      {icon&&<span style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF",display:"flex"}}>{icon}</span>}
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{width:"100%",padding:icon?"9px 12px 9px 36px":"9px 13px",borderRadius:9,border:`1.5px solid ${error?"#FCA5A5":"#E5E7EB"}`,fontSize:14,outline:"none",color:"#111",background:"#fff",boxSizing:"border-box",transition:"border-color .2s"}}
        onFocus={e=>e.target.style.borderColor="#6B7280"}
        onBlur={e=>e.target.style.borderColor=error?"#FCA5A5":"#E5E7EB"}/>
    </div>
    {error&&<p style={{color:"#EF4444",fontSize:12,marginTop:3}}>{error}</p>}
  </div>;
}

function Select({label,value,onChange,options,style={}}){
  return <div style={{marginBottom:14,...style}}>
    {label&&<label style={{display:"block",fontSize:13,fontWeight:600,color:"#374151",marginBottom:5}}>{label}</label>}
    <select value={value} onChange={onChange} style={{width:"100%",padding:"9px 13px",borderRadius:9,border:"1.5px solid #E5E7EB",fontSize:14,background:"#fff",color:"#111",outline:"none"}}>
      {options.map(o=><option key={o.value??o} value={o.value??o}>{o.label??o}</option>)}
    </select>
  </div>;
}

function Modal({open,onClose,title,children,width=520}){
  if(!open) return null;
  return <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,.55)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16,backdropFilter:"blur(2px)"}} onClick={onClose}>
    <div style={{background:"#fff",borderRadius:20,padding:28,width:"100%",maxWidth:width,maxHeight:"88vh",overflow:"auto",boxShadow:"0 24px 80px rgba(0,0,0,.25)"}} onClick={e=>e.stopPropagation()}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
        <h2 style={{fontSize:17,fontWeight:700,color:"#111"}}>{title}</h2>
        <button onClick={onClose} style={{background:"#F3F4F6",border:"none",borderRadius:"50%",width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#6B7280"}}><X size={15}/></button>
      </div>
      {children}
    </div>
  </div>;
}

function Badge({children,color="#F97316",bg}){
  return <span style={{background:bg||color+"18",color,fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:20,letterSpacing:.3,whiteSpace:"nowrap"}}>{children}</span>;
}

function Avatar({name,size=36}){
  const initials=(name||"?").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  const palette=["#F97316","#3B82F6","#16A34A","#7C3AED","#DC2626","#0891B2","#D97706"];
  const bg=palette[(name||"").charCodeAt(0)%palette.length];
  return <div style={{width:size,height:size,borderRadius:"50%",background:bg,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:size*.36,flexShrink:0}}>{initials}</div>;
}

function StatusBadge({status}){
  const c=STATUS_COLORS[status]||"#6B7280";
  const icons={"Recebido":<Clock size={10}/>,"Em Preparo":<ChefHat size={10}/>,"Pronto":<CheckCircle size={10}/>,"Saiu para Entrega":<Truck size={10}/>,"Entregue":<Check size={10}/>,"Cancelado":<XCircle size={10}/>};
  return <span style={{background:c+"15",color:c,fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:20,display:"inline-flex",alignItems:"center",gap:4}}>
    {icons[status]}{status}
  </span>;
}

function StatCard({label,value,icon,color,change,sub}){
  const {T}=useApp();
  return <Card style={{padding:20}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
      <div style={{width:44,height:44,borderRadius:12,background:color+"18",display:"flex",alignItems:"center",justifyContent:"center",color}}>{icon}</div>
      {change!=null&&<div style={{display:"flex",alignItems:"center",gap:3,fontSize:12,fontWeight:600,color:change>=0?"#16A34A":"#DC2626"}}>
        {change>=0?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>}{Math.abs(change)}%
      </div>}
    </div>
    <p style={{fontSize:22,fontWeight:800,color:"#111",margin:"0 0 3px"}}>{value}</p>
    <p style={{fontSize:12,color:"#9CA3AF",margin:0}}>{label}</p>
    {sub&&<p style={{fontSize:11,color:"#6B7280",margin:"4px 0 0"}}>{sub}</p>}
  </Card>;
}

// ─── LAYOUT ──────────────────────────────────────────────────────────────────
const ADMIN_NAV=[
  {id:"admin-dashboard",label:"Dashboard",icon:<LayoutDashboard size={18}/>},
  {id:"admin-orders",label:"Pedidos",icon:<ShoppingBag size={18}/>},
  {id:"admin-clients",label:"Clientes",icon:<Users size={18}/>},
  {id:"admin-products",label:"Cardápio",icon:<UtensilsCrossed size={18}/>},
  {id:"admin-promos",label:"Promoções",icon:<Tag size={18}/>},
  {id:"admin-reports",label:"Relatórios",icon:<BarChart3 size={18}/>},
  {id:"admin-settings",label:"Configurações",icon:<Settings size={18}/>},
];
const CLIENT_NAV=[
  {id:"client-home",label:"Início",icon:<Home size={18}/>},
  {id:"client-menu",label:"Cardápio",icon:<UtensilsCrossed size={18}/>},
  {id:"client-orders",label:"Meus Pedidos",icon:<Receipt size={18}/>},
  {id:"client-favorites",label:"Favoritos",icon:<Heart size={18}/>},
  {id:"client-profile",label:"Perfil",icon:<User size={18}/>},
];

function Sidebar({nav}){
  const {page,setPage,T,sidebarOpen,setSidebarOpen}=useApp();
  return <div style={{width:sidebarOpen?224:64,background:"#0F172A",flexShrink:0,transition:"width .25s ease",height:"100vh",position:"sticky",top:0,display:"flex",flexDirection:"column",zIndex:100,boxShadow:"2px 0 12px rgba(0,0,0,.12)"}}>
    <div style={{padding:"18px 14px",display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid #1E293B",minHeight:64}}>
      <div style={{width:36,height:36,borderRadius:10,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><ChefHat size={20} color="#fff"/></div>
      {sidebarOpen&&<div><p style={{color:"#fff",fontWeight:800,fontSize:15,margin:0,letterSpacing:-.3}}>LanchBox</p><p style={{color:"#475569",fontSize:10,margin:0,fontWeight:500}}>Sistema de Gestão</p></div>}
    </div>
    <nav style={{flex:1,padding:"10px 8px",overflowY:"auto"}}>
      {nav.map(item=>{
        const active=page===item.id;
        return <button key={item.id} onClick={()=>setPage(item.id)} title={!sidebarOpen?item.label:""} style={{width:"100%",display:"flex",alignItems:"center",gap:11,padding:"10px 12px",borderRadius:10,border:"none",background:active?T.primary+"25":"transparent",color:active?"#fff":"#94A3B8",cursor:"pointer",marginBottom:2,transition:"all .15s",textAlign:"left",position:"relative"}}>
          <span style={{color:active?T.primary:"#64748B",display:"flex",flexShrink:0}}>{item.icon}</span>
          {sidebarOpen&&<span style={{fontSize:13,fontWeight:active?600:400,whiteSpace:"nowrap"}}>{item.label}</span>}
          {active&&sidebarOpen&&<span style={{position:"absolute",left:0,top:"20%",width:3,height:"60%",background:T.primary,borderRadius:"0 3px 3px 0"}}/>}
        </button>;
      })}
    </nav>
    <div style={{borderTop:"1px solid #1E293B"}}>
      <button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{width:"100%",padding:"14px",background:"none",border:"none",color:"#475569",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:sidebarOpen?"flex-end":"center"}}>
        {sidebarOpen?<ChevronLeft size={18}/>:<ChevronRight size={18}/>}
      </button>
    </div>
  </div>;
}

function Header(){
  const {user,logout,T,unread,markRead,notifications,cartCount,setPage}=useApp();
  const [showNotif,setShowNotif]=useState(false);
  const [showProfile,setShowProfile]=useState(false);
  return <header style={{background:"#fff",borderBottom:"1px solid #F1F5F9",padding:"0 24px",height:64,display:"flex",alignItems:"center",gap:12,flexShrink:0,position:"sticky",top:0,zIndex:90}}>
    <div style={{flex:1,maxWidth:380}}>
      <div style={{position:"relative"}}>
        <Search size={15} style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF"}}/>
        <input placeholder="Buscar produtos, pedidos..." style={{width:"100%",padding:"8px 12px 8px 34px",borderRadius:10,border:"1.5px solid #E5E7EB",fontSize:13,outline:"none",background:"#F9FAFB",boxSizing:"border-box",color:"#111"}}
          onFocus={e=>e.target.style.borderColor="#9CA3AF"} onBlur={e=>e.target.style.borderColor="#E5E7EB"}/>
      </div>
    </div>
    <div style={{display:"flex",alignItems:"center",gap:6,marginLeft:"auto"}}>
      {user?.role==="client"&&<button onClick={()=>setPage("client-cart")} style={{position:"relative",background:"#F9FAFB",border:"1px solid #E5E7EB",borderRadius:10,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#374151"}}>
        <ShoppingCart size={17}/>
        {cartCount>0&&<span style={{position:"absolute",top:-5,right:-5,background:T.primary,color:"#fff",borderRadius:"50%",width:17,height:17,fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{cartCount}</span>}
      </button>}
      <div style={{position:"relative"}}>
        <button onClick={()=>{setShowNotif(!showNotif);markRead();setShowProfile(false);}} style={{position:"relative",background:"#F9FAFB",border:"1px solid #E5E7EB",borderRadius:10,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"#374151"}}>
          <Bell size={17}/>
          {unread>0&&<span style={{position:"absolute",top:-4,right:-4,background:"#EF4444",color:"#fff",borderRadius:"50%",width:16,height:16,fontSize:9,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{unread}</span>}
        </button>
        {showNotif&&<div style={{position:"absolute",right:0,top:46,background:"#fff",borderRadius:16,boxShadow:"0 8px 40px rgba(0,0,0,.15)",width:300,zIndex:200,border:"1px solid #F1F5F9",overflow:"hidden"}}>
          <div style={{padding:"13px 16px",borderBottom:"1px solid #F1F5F9",display:"flex",alignItems:"center",gap:8}}><Bell size={14} color="#374151"/><span style={{fontWeight:700,fontSize:14,color:"#111"}}>Notificações</span></div>
          {notifications.map(n=><div key={n.id} style={{padding:"11px 16px",borderBottom:"1px solid #F8FAFC",background:n.read?"#fff":"#F0F9FF",display:"flex",gap:10,alignItems:"flex-start"}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:n.read?"#E5E7EB":T.primary,marginTop:5,flexShrink:0}}/>
            <div><p style={{fontSize:13,color:"#374151",margin:0}}>{n.text}</p><p style={{fontSize:11,color:"#9CA3AF",margin:"3px 0 0"}}>há {n.time}</p></div>
          </div>)}
        </div>}
      </div>
      <div style={{position:"relative"}}>
        <button onClick={()=>{setShowProfile(!showProfile);setShowNotif(false);}} style={{display:"flex",alignItems:"center",gap:8,background:"none",border:"1px solid #E5E7EB",borderRadius:10,padding:"4px 10px 4px 5px",cursor:"pointer",height:38}}>
          <Avatar name={user?.name} size={28}/>
          <div style={{textAlign:"left",lineHeight:1}}>
            <p style={{fontSize:12,fontWeight:600,color:"#111",margin:0}}>{user?.name?.split(" ")[0]}</p>
            <p style={{fontSize:10,color:"#9CA3AF",margin:"2px 0 0"}}>{user?.role==="admin"?"Admin":"Cliente"}</p>
          </div>
          <ChevronDown size={12} color="#9CA3AF"/>
        </button>
        {showProfile&&<div style={{position:"absolute",right:0,top:46,background:"#fff",borderRadius:14,boxShadow:"0 8px 40px rgba(0,0,0,.15)",width:190,zIndex:200,border:"1px solid #F1F5F9",overflow:"hidden"}}>
          <button onClick={()=>setShowProfile(false)} style={{width:"100%",padding:"11px 15px",background:"none",border:"none",cursor:"pointer",textAlign:"left",fontSize:13,color:"#374151",display:"flex",alignItems:"center",gap:9}}><User size={14}/>Meu Perfil</button>
          <button onClick={()=>setShowProfile(false)} style={{width:"100%",padding:"11px 15px",background:"none",border:"none",cursor:"pointer",textAlign:"left",fontSize:13,color:"#374151",display:"flex",alignItems:"center",gap:9}}><Settings size={14}/>Configurações</button>
          <div style={{borderTop:"1px solid #F1F5F9"}}></div>
          <button onClick={logout} style={{width:"100%",padding:"11px 15px",background:"none",border:"none",cursor:"pointer",textAlign:"left",fontSize:13,color:"#DC2626",display:"flex",alignItems:"center",gap:9}}><LogOut size={14}/>Sair</button>
        </div>}
      </div>
    </div>
  </header>;
}

function Layout({children,nav}){
  return <div style={{display:"flex",minHeight:"100vh",background:"#F8FAFC"}}>
    <Sidebar nav={nav}/>
    <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,overflow:"hidden"}}>
      <Header/>
      <main style={{flex:1,padding:24,overflow:"auto"}}>{children}</main>
      <footer style={{background:"#fff",borderTop:"1px solid #F1F5F9",padding:"10px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:11,color:"#CBD5E1",display:"flex",alignItems:"center",gap:6}}><Shield size={11}/>© 2025 LanchBox System — Todos os direitos reservados</span>
        <span style={{fontSize:11,color:"#CBD5E1"}}>v2.2.0</span>
      </footer>
    </div>
  </div>;
}

// ─── AUTH ────────────────────────────────────────────────────────────────────
function LoginPage(){
  const {login,setPage,T}=useApp();
  const [email,setEmail]=useState("joao@email.com");
  const [pass,setPass]=useState("123456");
  const [loading,setLoading]=useState(false);
  const go=async(role)=>{setLoading(true);await new Promise(r=>setTimeout(r,700));login(email,pass,role);setLoading(false);};
  return <div style={{minHeight:"100vh",background:"#0F172A",display:"flex"}}>
    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:36}}>
          <div style={{width:48,height:48,borderRadius:14,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center"}}><ChefHat size={26} color="#fff"/></div>
          <div><h1 style={{color:"#fff",fontSize:22,fontWeight:800,margin:0}}>LanchBox</h1><p style={{color:"#475569",fontSize:13,margin:0}}>Sistema de Gestão</p></div>
        </div>
        <div style={{background:"#1E293B",borderRadius:20,padding:32,border:"1px solid #334155"}}>
          <h2 style={{color:"#F1F5F9",fontSize:18,fontWeight:700,marginBottom:6}}>Entrar na conta</h2>
          <p style={{color:"#64748B",fontSize:13,marginBottom:24}}>Bem-vindo de volta!</p>
          <Input label={<span style={{color:"#94A3B8"}}>E-mail</span>} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seu@email.com" icon={<Mail size={14}/>} style={{marginBottom:12}}/>
          <Input label={<span style={{color:"#94A3B8"}}>Senha</span>} type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" icon={<Lock size={14}/>}/>
          <div style={{display:"flex",justifyContent:"flex-end",marginBottom:20}}>
            <button style={{background:"none",border:"none",color:T.primary,fontSize:13,cursor:"pointer",fontWeight:600}}>Esqueci a senha</button>
          </div>
          <button onClick={()=>go("client")} disabled={loading} style={{width:"100%",padding:"12px",borderRadius:10,border:"none",background:T.primary,color:"#fff",fontWeight:700,fontSize:14,cursor:loading?"not-allowed":"pointer",marginBottom:10,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            {loading?<><RefreshCw size={14} style={{animation:"spin 1s linear infinite"}}/>Entrando...</>:<><Zap size={15}/>Entrar como Cliente</>}
          </button>
          <button onClick={()=>go("admin")} disabled={loading} style={{width:"100%",padding:"11px",borderRadius:10,border:"1px solid #334155",background:"transparent",color:"#94A3B8",fontWeight:600,fontSize:13,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <Shield size={14}/>Entrar como Administrador
          </button>
        </div>
        <p style={{color:"#475569",fontSize:13,textAlign:"center",marginTop:20}}>Não tem conta? <button onClick={()=>setPage("register")} style={{background:"none",border:"none",color:T.primary,fontWeight:600,cursor:"pointer"}}>Cadastre-se</button></p>
      </div>
    </div>
    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",background:"#0A0F1E",borderLeft:"1px solid #1E293B"}}>
      <div style={{textAlign:"center",maxWidth:320,padding:24}}>
        <div style={{fontSize:80,marginBottom:24}}>🍔</div>
        <h2 style={{color:"#F1F5F9",fontSize:24,fontWeight:800,marginBottom:12}}>O melhor sistema para sua lanchonete</h2>
        <p style={{color:"#475569",fontSize:14,lineHeight:1.7}}>Gerencie pedidos, clientes, cardápio e muito mais em um só lugar. Rápido, moderno e profissional.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:28}}>
          {[["⚡","Rápido"],["🔒","Seguro"],["📊","Analítico"]].map(([e,l])=><div key={l} style={{background:"#1E293B",borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:16}}>{e}</span><span style={{color:"#94A3B8",fontSize:12,fontWeight:600}}>{l}</span>
          </div>)}
        </div>
      </div>
    </div>
  </div>;
}

function RegisterPage(){
  const {setPage,login,T}=useApp();
  const [form,setForm]=useState({name:"",email:"",phone:"",pass:"",confirm:""});
  const [loading,setLoading]=useState(false);
  const f=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const go=async()=>{setLoading(true);await new Promise(r=>setTimeout(r,700));login(form.email,form.pass,"client");setLoading(false);};
  return <div style={{minHeight:"100vh",background:"#0F172A",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
    <div style={{background:"#1E293B",borderRadius:20,padding:36,width:"100%",maxWidth:460,border:"1px solid #334155"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:28}}>
        <div style={{width:40,height:40,borderRadius:12,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center"}}><ChefHat size={20} color="#fff"/></div>
        <div><h2 style={{color:"#F1F5F9",fontSize:18,fontWeight:800,margin:0}}>Criar conta</h2><p style={{color:"#475569",fontSize:12,margin:0}}>Junte-se ao LanchBox</p></div>
      </div>
      <Input label={<span style={{color:"#94A3B8"}}>Nome completo</span>} value={form.name} onChange={f("name")} placeholder="João da Silva" icon={<User size={14}/>}/>
      <Input label={<span style={{color:"#94A3B8"}}>E-mail</span>} type="email" value={form.email} onChange={f("email")} placeholder="seu@email.com" icon={<Mail size={14}/>}/>
      <Input label={<span style={{color:"#94A3B8"}}>Telefone</span>} value={form.phone} onChange={f("phone")} placeholder="(35) 99999-9999" icon={<Phone size={14}/>}/>
      <Input label={<span style={{color:"#94A3B8"}}>Senha</span>} type="password" value={form.pass} onChange={f("pass")} placeholder="••••••••" icon={<Lock size={14}/>}/>
      <Input label={<span style={{color:"#94A3B8"}}>Confirmar senha</span>} type="password" value={form.confirm} onChange={f("confirm")} placeholder="••••••••" icon={<Lock size={14}/>}/>
      <button onClick={go} disabled={loading} style={{width:"100%",padding:"12px",borderRadius:10,border:"none",background:T.primary,color:"#fff",fontWeight:700,fontSize:14,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:4}}>
        {loading?<><RefreshCw size={14}/>Criando...</>:<><UserCheck size={15}/>Criar conta</>}
      </button>
      <p style={{color:"#475569",fontSize:13,textAlign:"center",marginTop:16}}>Já tem conta? <button onClick={()=>setPage("login")} style={{background:"none",border:"none",color:T.primary,fontWeight:600,cursor:"pointer"}}>Entrar</button></p>
    </div>
  </div>;
}

// ─── ADMIN PAGES ──────────────────────────────────────────────────────────────
function AdminDashboard(){
  const {orders,CLIENTS,products,T}=useApp();
  const revenue=orders.reduce((s,o)=>s+o.total,0);
  const avgTicket=revenue/orders.length;
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Dashboard</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>Visão geral do negócio</p></div>
      <div style={{display:"flex",gap:8}}>
        <Btn variant="secondary" size="sm" icon={<Download size={14}/>}>Exportar</Btn>
        <Btn variant="secondary" size="sm" icon={<RefreshCw size={14}/>}>Atualizar</Btn>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:22}}>
      <StatCard label="Receita Total" value={`R$ ${revenue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,".")}`} icon={<DollarSign size={20}/>} color="#16A34A" change={12}/>
      <StatCard label="Pedidos Hoje" value={orders.slice(0,12).length} icon={<ShoppingBag size={20}/>} color="#3B82F6" change={8}/>
      <StatCard label="Total Clientes" value={CLIENTS.length} icon={<Users size={20}/>} color="#7C3AED" change={5}/>
      <StatCard label="Ticket Médio" value={`R$ ${avgTicket.toFixed(2).replace(".",",")}`} icon={<Target size={20}/>} color="#F97316" change={-3}/>
      <StatCard label="Produtos Ativos" value={products.filter(p=>p.available).length} icon={<UtensilsCrossed size={20}/>} color="#0891B2"/>
      <StatCard label="Avaliação" value="4.8 ★" icon={<Star size={20}/>} color="#EAB308" sub="Média de 148 avaliações"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:0,display:"flex",alignItems:"center",gap:7}}><TrendingUp size={16} color={T.primary}/>Receita Semanal</h3>
          <Badge color={T.primary}>Esta semana</Badge>
        </div>
        <ResponsiveContainer width="100%" height={210}>
          <AreaChart data={SALES_DAILY}>
            <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.primary} stopOpacity={.25}/><stop offset="95%" stopColor={T.primary} stopOpacity={0}/></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey="day" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false} tickFormatter={v=>`R$${(v/1000).toFixed(0)}k`}/>
            <Tooltip contentStyle={{borderRadius:10,border:"1px solid #E5E7EB",fontSize:12}} formatter={v=>[`R$ ${v.toFixed(2)}`,""]}/>
            <Area type="monotone" dataKey="vendas" stroke={T.primary} fill="url(#g1)" strokeWidth={2.5}/>
          </AreaChart>
        </ResponsiveContainer>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><PieChart size={16} color={T.primary}/>Status dos Pedidos</h3>
        <ResponsiveContainer width="100%" height={160}>
          <RPieChart>
            <Pie data={STATUS_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
              {STATUS_PIE.map((e,i)=><Cell key={i} fill={e.color}/>)}
            </Pie>
            <Tooltip contentStyle={{borderRadius:10,fontSize:12}} formatter={(v,n)=>[`${v}%`,n]}/>
          </RPieChart>
        </ResponsiveContainer>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 8px",marginTop:6}}>
          {STATUS_PIE.map(s=><div key={s.name} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#64748B"}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:s.color,flexShrink:0}}/>{s.name} <span style={{fontWeight:700,color:"#374151"}}>{s.value}%</span>
          </div>)}
        </div>
      </Card>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><BarChart3 size={16} color={T.primary}/>Produtos Mais Vendidos</h3>
        <ResponsiveContainer width="100%" height={190}>
          <BarChart data={TOP_PRODS}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey="name" tick={{fontSize:10,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:10,border:"1px solid #E5E7EB",fontSize:12}}/>
            <Bar dataKey="vendas" fill={T.primary} radius={[5,5,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><Activity size={16} color={T.primary}/>Receita Mensal</h3>
        <ResponsiveContainer width="100%" height={190}>
          <LineChart data={SALES_MONTHLY.slice(0,6)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey="mes" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
            <Tooltip contentStyle={{borderRadius:10,border:"1px solid #E5E7EB",fontSize:12}} formatter={v=>[`R$ ${v.toFixed(0)}`,""]}/>
            <Line type="monotone" dataKey="receita" stroke={T.primary} strokeWidth={2.5} dot={{fill:T.primary,r:3,strokeWidth:0}}/>
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><ShoppingBag size={16} color={T.primary}/>Últimos Pedidos</h3>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{borderBottom:"1px solid #F1F5F9"}}>{["Pedido","Cliente","Total","Status"].map(h=><th key={h} style={{textAlign:"left",padding:"6px 8px",fontSize:11,color:"#94A3B8",fontWeight:600,textTransform:"uppercase",letterSpacing:.5}}>{h}</th>)}</tr></thead>
          <tbody>{orders.slice(0,5).map(o=><tr key={o.id} style={{borderBottom:"1px solid #F8FAFC"}}>
            <td style={{padding:"9px 8px",fontSize:12,fontWeight:700,color:"#0F172A"}}>{o.id}</td>
            <td style={{padding:"9px 8px",fontSize:12,color:"#374151"}}>{o.client.split(" ")[0]}</td>
            <td style={{padding:"9px 8px",fontSize:12,fontWeight:700,color:"#0F172A"}}>R$ {o.total.toFixed(2).replace(".",",")}</td>
            <td style={{padding:"9px 8px"}}><StatusBadge status={o.status}/></td>
          </tr>)}</tbody>
        </table>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><Activity size={16} color={T.primary}/>Atividades Recentes</h3>
        {[
          {icon:<UserCheck size={15}/>,text:"Ana Silva se cadastrou",time:"há 2 min",c:"#16A34A"},
          {icon:<ShoppingBag size={15}/>,text:"Pedido #01028 recebido",time:"há 5 min",c:T.primary},
          {icon:<XCircle size={15}/>,text:"Pedido #01020 cancelado",time:"há 12 min",c:"#DC2626"},
          {icon:<Edit2 size={15}/>,text:"X-Burguer atualizado",time:"há 20 min",c:"#3B82F6"},
          {icon:<Tag size={15}/>,text:"Promoção 'X-Tudo 15%' ativa",time:"há 1h",c:"#7C3AED"},
        ].map((a,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:11,padding:"9px 0",borderBottom:i<4?"1px solid #F8FAFC":"none"}}>
          <div style={{width:34,height:34,borderRadius:10,background:a.c+"18",display:"flex",alignItems:"center",justifyContent:"center",color:a.c,flexShrink:0}}>{a.icon}</div>
          <div style={{flex:1}}><p style={{fontSize:13,color:"#374151",margin:0}}>{a.text}</p><p style={{fontSize:11,color:"#94A3B8",margin:"2px 0 0"}}>{a.time}</p></div>
        </div>)}
      </Card>
    </div>
  </div>;
}

function AdminOrders(){
  const {orders,setOrders,showToast,T}=useApp();
  const [filter,setFilter]=useState("Todos");
  const [selected,setSelected]=useState(null);
  const statuses=["Todos","Recebido","Em Preparo","Pronto","Saiu para Entrega","Entregue","Cancelado"];
  const filtered=filter==="Todos"?orders:orders.filter(o=>o.status===filter);
  const advance=o=>{const i=STATUS_FLOW.indexOf(o.status);if(i<0||i>=STATUS_FLOW.length-1)return;const ns=STATUS_FLOW[i+1];setOrders(p=>p.map(x=>x.id===o.id?{...x,status:ns}:x));showToast(`${o.id} → ${ns}`);};
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Pedidos</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>{filtered.length} pedidos encontrados</p></div>
      <div style={{display:"flex",gap:8}}>
        <Btn variant="secondary" size="sm" icon={<Filter size={14}/>}>Filtrar</Btn>
        <Btn variant="secondary" size="sm" icon={<Download size={14}/>}>Exportar</Btn>
      </div>
    </div>
    <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
      {statuses.map(s=>{
        const cnt=s==="Todos"?orders.length:orders.filter(o=>o.status===s).length;
        const active=filter===s;
        return <button key={s} onClick={()=>setFilter(s)} style={{padding:"6px 13px",borderRadius:20,border:`1.5px solid ${active?T.primary:"#E2E8F0"}`,background:active?T.primary:"#fff",color:active?"#fff":"#64748B",fontSize:12,cursor:"pointer",fontWeight:active?700:400,display:"flex",alignItems:"center",gap:5,transition:"all .15s"}}>
          {s} <span style={{background:active?"rgba(255,255,255,.25)":STATUS_COLORS[s]||"#E2E8F0",color:active?"#fff":STATUS_COLORS[s]?"#fff":"#64748B",borderRadius:10,padding:"0 6px",fontSize:10,fontWeight:700}}>{cnt}</span>
        </button>;
      })}
    </div>
    <Card style={{padding:0,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{background:"#F8FAFC",borderBottom:"1px solid #F1F5F9"}}>
          {["Pedido","Cliente","Itens","Total","Pagamento","Hora","Status","Ações"].map(h=><th key={h} style={{padding:"11px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:.5,textTransform:"uppercase"}}>{h}</th>)}
        </tr></thead>
        <tbody>{filtered.map(o=><tr key={o.id} style={{borderBottom:"1px solid #F8FAFC",transition:"background .1s"}} onMouseEnter={e=>e.currentTarget.style.background="#FAFAFA"} onMouseLeave={e=>e.currentTarget.style.background=""}>
          <td style={{padding:"11px 14px",fontWeight:700,color:"#0F172A",fontSize:13}}>{o.id}</td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:8}}><Avatar name={o.client} size={26}/><span style={{fontSize:13,color:"#374151"}}>{o.client.split(" ")[0]}</span></div></td>
          <td style={{padding:"11px 14px",fontSize:12,color:"#64748B"}}>{o.products.length} iten{o.products.length!==1?"s":""}</td>
          <td style={{padding:"11px 14px",fontWeight:700,color:"#0F172A",fontSize:13}}>R$ {o.total.toFixed(2).replace(".",",")}</td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:"#374151"}}>{o.payment==="PIX"?<Smartphone size={12}/>:o.payment==="Dinheiro"?<Banknote size={12}/>:<CreditCard size={12}/>}{o.payment}</div></td>
          <td style={{padding:"11px 14px",fontSize:12,color:"#94A3B8",display:"flex",alignItems:"center",gap:4}}><Clock size={11}/>{o.time}</td>
          <td style={{padding:"11px 14px"}}><StatusBadge status={o.status}/></td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",gap:6}}>
            <button onClick={()=>setSelected(o)} style={{background:"#F1F5F9",border:"none",borderRadius:7,padding:"5px 8px",fontSize:11,cursor:"pointer",fontWeight:600,display:"flex",alignItems:"center",gap:4,color:"#374151"}}><Eye size={12}/>Ver</button>
            {o.status!=="Entregue"&&o.status!=="Cancelado"&&<button onClick={()=>advance(o)} style={{background:T.primary+"18",border:"none",borderRadius:7,padding:"5px 8px",fontSize:11,cursor:"pointer",fontWeight:600,color:T.primary,display:"flex",alignItems:"center",gap:4}}><ArrowRight size={12}/>Avançar</button>}
          </div></td>
        </tr>)}</tbody>
      </table>
    </Card>
    <Modal open={!!selected} onClose={()=>setSelected(null)} title={`Pedido ${selected?.id}`} width={540}>
      {selected&&<>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}}>
          {[["Cliente",selected.client,<User size={13}/>],["Pagamento",selected.payment,<CreditCard size={13}/>],["Endereço",selected.address,<MapPin size={13}/>],["Data/Hora",`${selected.date} ${selected.time}`,<Calendar size={13}/>]].map(([l,v,ic])=><div key={l} style={{background:"#F8FAFC",borderRadius:10,padding:12}}>
            <p style={{fontSize:11,color:"#94A3B8",margin:0,display:"flex",alignItems:"center",gap:5}}>{ic}{l}</p>
            <p style={{fontSize:13,fontWeight:600,color:"#0F172A",margin:"4px 0 0"}}>{v}</p>
          </div>)}
        </div>
        <h4 style={{fontSize:13,fontWeight:700,margin:"0 0 10px",color:"#374151",display:"flex",alignItems:"center",gap:6}}><UtensilsCrossed size={14}/>Itens do pedido</h4>
        <div style={{marginBottom:14}}>
          {selected.products.map((p,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #F1F5F9",alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{background:"#F1F5F9",color:"#374151",borderRadius:6,padding:"2px 7px",fontSize:12,fontWeight:700}}>{p.qty}x</span><span style={{fontSize:13,color:"#374151"}}>{p.name}</span></div>
            <span style={{fontSize:13,fontWeight:700,color:"#0F172A"}}>R$ {(p.price*p.qty).toFixed(2).replace(".",",")}</span>
          </div>)}
          <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0 0",borderTop:"2px solid #F1F5F9",marginTop:4}}>
            <span style={{fontWeight:800,fontSize:15,color:"#0F172A"}}>Total</span>
            <span style={{fontWeight:800,fontSize:16,color:T.primary}}>R$ {selected.total.toFixed(2).replace(".",",")}</span>
          </div>
        </div>
        <h4 style={{fontSize:13,fontWeight:700,margin:"0 0 14px",color:"#374151",display:"flex",alignItems:"center",gap:6}}><Truck size={14}/>Acompanhamento</h4>
        <div style={{display:"flex",alignItems:"flex-start",position:"relative"}}>
          <div style={{position:"absolute",top:13,left:13,width:`${(Math.max(0,STATUS_FLOW.indexOf(selected.status)))/(STATUS_FLOW.length-1)*100}%`,height:2,background:T.primary,transition:"width .5s",zIndex:1}}/>
          <div style={{position:"absolute",top:13,left:13,right:13,height:2,background:"#E2E8F0"}}/>
          {STATUS_FLOW.map((s,i)=>{
            const done=STATUS_FLOW.indexOf(selected.status)>=i;
            const cur=STATUS_FLOW.indexOf(selected.status)===i;
            return <div key={s} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",zIndex:2}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:done?T.primary:"#E2E8F0",border:`3px solid ${cur?T.primary:done?T.primary:"#E2E8F0"}`,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s"}}>
                {done?<Check size={13} color="#fff"/>:<span style={{fontSize:10,fontWeight:700,color:"#94A3B8"}}>{i+1}</span>}
              </div>
              <p style={{fontSize:9,color:done?T.primary:"#94A3B8",marginTop:6,textAlign:"center",lineHeight:1.3,fontWeight:done?600:400}}>{s}</p>
            </div>;
          })}
        </div>
        {selected.obs&&<div style={{marginTop:16,padding:12,background:"#FFFBEB",borderRadius:10,border:"1px solid #FEF08A",display:"flex",gap:8,alignItems:"flex-start"}}>
          <MessageSquare size={14} color="#CA8A04" style={{marginTop:1,flexShrink:0}}/>
          <p style={{fontSize:13,color:"#92400E",margin:0}}><b>Obs:</b> {selected.obs}</p>
        </div>}
      </>}
    </Modal>
  </div>;
}

function AdminClients(){
  const {CLIENTS,T}=useApp();
  const [search,setSearch]=useState("");
  const [selected,setSelected]=useState(null);
  const filtered=CLIENTS.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.email.toLowerCase().includes(search.toLowerCase()));
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Clientes</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>{CLIENTS.length} clientes cadastrados</p></div>
      <Btn size="sm" icon={<Download size={14}/>} variant="secondary">Exportar</Btn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:20}}>
      <StatCard label="Total" value={CLIENTS.length} icon={<Users size={18}/>} color="#3B82F6"/>
      <StatCard label="Ativos" value={CLIENTS.filter(c=>c.status==="active").length} icon={<UserCheck size={18}/>} color="#16A34A"/>
      <StatCard label="Bloqueados" value={CLIENTS.filter(c=>c.status==="blocked").length} icon={<UserX size={18}/>} color="#DC2626"/>
      <StatCard label="Novos (mês)" value={4} icon={<Sparkles size={18}/>} color="#7C3AED"/>
    </div>
    <Card style={{padding:0,overflow:"hidden"}}>
      <div style={{padding:"14px 16px",borderBottom:"1px solid #F1F5F9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:14,fontWeight:600,color:"#374151",display:"flex",alignItems:"center",gap:6}}><Users size={15}/>Lista de Clientes</span>
        <div style={{position:"relative",width:260}}>
          <Search size={13} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF"}}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nome ou e-mail..." style={{width:"100%",padding:"7px 10px 7px 30px",borderRadius:8,border:"1.5px solid #E5E7EB",fontSize:13,outline:"none",boxSizing:"border-box",color:"#111"}}/>
        </div>
      </div>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{background:"#F8FAFC",borderBottom:"1px solid #F1F5F9"}}>
          {["Cliente","Contato","Pedidos","Total Gasto","Desde","Status","Ações"].map(h=><th key={h} style={{padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"#94A3B8",textTransform:"uppercase",letterSpacing:.5}}>{h}</th>)}
        </tr></thead>
        <tbody>{filtered.map(c=><tr key={c.id} style={{borderBottom:"1px solid #F8FAFC"}} onMouseEnter={e=>e.currentTarget.style.background="#FAFAFA"} onMouseLeave={e=>e.currentTarget.style.background=""}>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><Avatar name={c.name} size={32}/><div><p style={{margin:0,fontWeight:600,fontSize:13,color:"#0F172A"}}>{c.name}</p><p style={{margin:0,fontSize:11,color:"#94A3B8"}}>#{String(c.id).padStart(4,"0")}</p></div></div></td>
          <td style={{padding:"11px 14px"}}><div><p style={{margin:0,fontSize:12,color:"#374151",display:"flex",alignItems:"center",gap:4}}><Mail size={10}/>{c.email}</p><p style={{margin:"2px 0 0",fontSize:12,color:"#94A3B8",display:"flex",alignItems:"center",gap:4}}><Phone size={10}/>{c.phone}</p></div></td>
          <td style={{padding:"11px 14px",fontSize:13,fontWeight:700,color:"#0F172A"}}>{c.orders}</td>
          <td style={{padding:"11px 14px",fontSize:13,fontWeight:700,color:"#16A34A"}}>R$ {c.spent.toFixed(2).replace(".",",")}</td>
          <td style={{padding:"11px 14px",fontSize:12,color:"#94A3B8",display:"flex",alignItems:"center",gap:4}}><Calendar size={11}/>{c.since}</td>
          <td style={{padding:"11px 14px"}}><Badge color={c.status==="active"?"#16A34A":"#DC2626"}>{c.status==="active"?"Ativo":"Bloqueado"}</Badge></td>
          <td style={{padding:"11px 14px"}}><button onClick={()=>setSelected(c)} style={{background:T.primary+"15",border:"none",borderRadius:7,padding:"5px 10px",fontSize:11,cursor:"pointer",color:T.primary,fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Eye size={11}/>Ver</button></td>
        </tr>)}</tbody>
      </table>
    </Card>
    <Modal open={!!selected} onClose={()=>setSelected(null)} title="Perfil do Cliente">
      {selected&&<div>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20,padding:"0 0 20px",borderBottom:"1px solid #F1F5F9"}}>
          <Avatar name={selected.name} size={56}/>
          <div>
            <h3 style={{margin:0,fontSize:18,fontWeight:800,color:"#0F172A"}}>{selected.name}</h3>
            <p style={{margin:"3px 0",color:"#64748B",fontSize:13,display:"flex",alignItems:"center",gap:5}}><Mail size={12}/>{selected.email}</p>
            <Badge color={selected.status==="active"?"#16A34A":"#DC2626"}>{selected.status==="active"?"Cliente Ativo":"Bloqueado"}</Badge>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
          {[["Telefone",selected.phone,<Phone size={13}/>],["Cadastro",selected.since,<Calendar size={13}/>],["Pedidos",selected.orders,<ShoppingBag size={13}/>],["Total Gasto",`R$ ${selected.spent.toFixed(2).replace(".",",")}`,<DollarSign size={13}/>]].map(([l,v,ic])=><div key={l} style={{background:"#F8FAFC",borderRadius:10,padding:12}}>
            <p style={{fontSize:11,color:"#94A3B8",margin:0,display:"flex",alignItems:"center",gap:5}}>{ic}{l}</p>
            <p style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"4px 0 0"}}>{v}</p>
          </div>)}
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn variant="ghost" size="sm" icon={<Edit2 size={13}/>} style={{flex:1,justifyContent:"center"}}>Editar</Btn>
          <Btn variant="danger" size="sm" icon={<Ban size={13}/>} style={{flex:1,justifyContent:"center"}}>{selected.status==="active"?"Bloquear":"Ativar"}</Btn>
        </div>
      </div>}
    </Modal>
  </div>;
}

function AdminProducts(){
  const {products,setProducts,showToast,T}=useApp();
  const [showForm,setShowForm]=useState(false);
  const [editItem,setEditItem]=useState(null);
  const [search,setSearch]=useState("");
  const [catF,setCatF]=useState("Todos");
  const cats=["Todos","Lanches","Bebidas","Combos","Sobremesas"];
  const catIcons={Lanches:<UtensilsCrossed size={13}/>,Bebidas:<Coffee size={13}/>,Combos:<Layers size={13}/>,Sobremesas:<Sparkles size={13}/>};
  const filtered=products.filter(p=>(catF==="Todos"||p.cat===catF)&&(!search||p.name.toLowerCase().includes(search.toLowerCase())));
  const [form,setForm]=useState({name:"",cat:"Lanches",price:"",desc:"",available:true,highlight:false,prep:15});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.type==="checkbox"?e.target.checked:e.target.value}));
  const save=()=>{
    if(!form.name||!form.price){showToast("Preencha nome e preço","error");return;}
    if(editItem){setProducts(prev=>prev.map(p=>p.id===editItem.id?{...p,...form,price:+form.price,prep:+form.prep}:p));showToast("Produto atualizado!");}
    else{setProducts(prev=>[...prev,{...form,id:Date.now(),price:+form.price,prep:+form.prep,rating:4.5,sales:0,promo:null,ings:[]}]);showToast("Produto criado!");}
    setShowForm(false);setEditItem(null);setForm({name:"",cat:"Lanches",price:"",desc:"",available:true,highlight:false,prep:15});
  };
  const del=id=>{setProducts(p=>p.filter(x=>x.id!==id));showToast("Produto removido");};
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Cardápio</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>{products.length} produtos cadastrados</p></div>
      <Btn onClick={()=>{setEditItem(null);setShowForm(true);}} icon={<Plus size={15}/>}>Novo Produto</Btn>
    </div>
    <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
      {cats.map(c=><button key={c} onClick={()=>setCatF(c)} style={{padding:"6px 13px",borderRadius:20,border:`1.5px solid ${catF===c?T.primary:"#E2E8F0"}`,background:catF===c?T.primary:"#fff",color:catF===c?"#fff":"#64748B",fontSize:12,cursor:"pointer",fontWeight:catF===c?700:400,display:"flex",alignItems:"center",gap:5}}>
        {c!=="Todos"&&catIcons[c]}{c}
      </button>)}
      <div style={{marginLeft:"auto",position:"relative",width:240}}>
        <Search size={13} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF"}}/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar produto..." style={{width:"100%",padding:"7px 10px 7px 30px",borderRadius:8,border:"1.5px solid #E5E7EB",fontSize:13,outline:"none",boxSizing:"border-box",color:"#111"}}/>
      </div>
    </div>
    <Card style={{padding:0,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{background:"#F8FAFC",borderBottom:"1px solid #F1F5F9"}}>
          {["Produto","Categoria","Preço","Preparo","Avaliação","Vendas","Status","Ações"].map(h=><th key={h} style={{padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"#94A3B8",textTransform:"uppercase",letterSpacing:.5}}>{h}</th>)}
        </tr></thead>
        <tbody>{filtered.map(p=><tr key={p.id} style={{borderBottom:"1px solid #F8FAFC"}} onMouseEnter={e=>e.currentTarget.style.background="#FAFAFA"} onMouseLeave={e=>e.currentTarget.style.background=""}>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:38,height:38,borderRadius:10,background:"#F1F5F9",display:"flex",alignItems:"center",justifyContent:"center",color:T.primary}}><UtensilsCrossed size={16}/></div>
            <div><p style={{margin:0,fontWeight:600,fontSize:13,color:"#0F172A"}}>{p.name}</p><p style={{margin:0,fontSize:11,color:"#94A3B8"}}>{p.desc.slice(0,35)}…</p></div>
          </div></td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:"#374151"}}>{catIcons[p.cat]}{p.cat}</div></td>
          <td style={{padding:"11px 14px",fontWeight:700,color:"#0F172A",fontSize:13}}>R$ {p.price.toFixed(2).replace(".",",")}</td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:4,fontSize:12,color:"#64748B"}}><Timer size={11}/>{p.prep} min</div></td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",alignItems:"center",gap:3,fontSize:12}}><Star size={11} color="#EAB308" fill="#EAB308"/>{p.rating}</div></td>
          <td style={{padding:"11px 14px",fontSize:13,color:"#374151"}}>{p.sales}</td>
          <td style={{padding:"11px 14px"}}><Badge color={p.available?"#16A34A":"#DC2626"}>{p.available?"Ativo":"Inativo"}</Badge></td>
          <td style={{padding:"11px 14px"}}><div style={{display:"flex",gap:5}}>
            <button onClick={()=>{setEditItem(p);setForm({name:p.name,cat:p.cat,price:p.price,desc:p.desc,available:p.available,highlight:p.highlight,prep:p.prep});setShowForm(true);}} style={{background:"#EFF6FF",border:"none",borderRadius:7,padding:"5px 7px",cursor:"pointer",color:"#2563EB",display:"flex"}}><Edit2 size={13}/></button>
            <button onClick={()=>del(p.id)} style={{background:"#FEF2F2",border:"none",borderRadius:7,padding:"5px 7px",cursor:"pointer",color:"#DC2626",display:"flex"}}><Trash2 size={13}/></button>
          </div></td>
        </tr>)}</tbody>
      </table>
    </Card>
    <Modal open={showForm} onClose={()=>{setShowForm(false);setEditItem(null);}} title={editItem?"Editar Produto":"Novo Produto"}>
      <Input label="Nome do produto" value={form.name} onChange={ff("name")} placeholder="Ex: X-Burguer Especial" icon={<UtensilsCrossed size={14}/>}/>
      <Select label="Categoria" value={form.cat} onChange={ff("cat")} options={["Lanches","Bebidas","Combos","Sobremesas"]}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Preço (R$)" type="number" value={form.price} onChange={ff("price")} placeholder="0,00" icon={<DollarSign size={14}/>}/>
        <Input label="Tempo de preparo (min)" type="number" value={form.prep} onChange={ff("prep")} placeholder="15" icon={<Timer size={14}/>}/>
      </div>
      <div style={{marginBottom:14}}>
        <label style={{display:"block",fontSize:13,fontWeight:600,color:"#374151",marginBottom:5}}>Descrição</label>
        <textarea value={form.desc} onChange={ff("desc")} placeholder="Descreva os ingredientes e diferenciais..." rows={3} style={{width:"100%",padding:"9px 13px",borderRadius:9,border:"1.5px solid #E5E7EB",fontSize:14,resize:"vertical",boxSizing:"border-box",outline:"none",color:"#111"}}/>
      </div>
      <div style={{display:"flex",gap:24,marginBottom:20}}>
        <label style={{display:"flex",alignItems:"center",gap:7,fontSize:14,cursor:"pointer",color:"#374151"}}><input type="checkbox" checked={form.available} onChange={ff("available")} style={{width:16,height:16}}/>Disponível</label>
        <label style={{display:"flex",alignItems:"center",gap:7,fontSize:14,cursor:"pointer",color:"#374151"}}><input type="checkbox" checked={form.highlight} onChange={ff("highlight")} style={{width:16,height:16}}/>Destaque</label>
      </div>
      <div style={{display:"flex",gap:10}}>
        <Btn onClick={save} style={{flex:1,justifyContent:"center"}} icon={<Save size={15}/>}>Salvar Produto</Btn>
        <Btn onClick={()=>{setShowForm(false);setEditItem(null);}} variant="secondary" style={{flex:1,justifyContent:"center"}} icon={<X size={15}/>}>Cancelar</Btn>
      </div>
    </Modal>
  </div>;
}

function AdminPromos(){
  const {promos,setPromos,showToast,T}=useApp();
  const [showForm,setShowForm]=useState(false);
  const [form,setForm]=useState({name:"",type:"percent",value:"",start:"",end:""});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const toggle=id=>{setPromos(p=>p.map(x=>x.id===id?{...x,active:!x.active}:x));showToast("Promoção atualizada");};
  const save=()=>{setPromos(p=>[...p,{...form,id:Date.now(),value:+form.value,products:[],active:true}]);showToast("Promoção criada!");setShowForm(false);setForm({name:"",type:"percent",value:"",start:"",end:""});};
  const typeLabel={percent:"Desconto percentual",fixed:"Desconto fixo",frete:"Frete grátis"};
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Promoções</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>{promos.filter(p=>p.active).length} promoções ativas</p></div>
      <Btn onClick={()=>setShowForm(true)} icon={<Plus size={15}/>}>Nova Promoção</Btn>
    </div>
    <div style={{display:"grid",gap:12}}>
      {promos.map(p=><Card key={p.id} style={{padding:18}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:46,height:46,borderRadius:12,background:p.active?T.primary+"18":"#F1F5F9",display:"flex",alignItems:"center",justifyContent:"center",color:p.active?T.primary:"#94A3B8",flexShrink:0}}>
            {p.type==="percent"?<Percent size={20}/>:p.type==="frete"?<Truck size={20}/>:<Tag size={20}/>}
          </div>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:5}}>
              <h3 style={{margin:0,fontSize:15,fontWeight:700,color:"#0F172A"}}>{p.name}</h3>
              <Badge color={p.active?"#16A34A":"#94A3B8"}>{p.active?"Ativa":"Inativa"}</Badge>
            </div>
            <div style={{display:"flex",gap:16,fontSize:12,color:"#64748B",flexWrap:"wrap"}}>
              <span style={{display:"flex",alignItems:"center",gap:4}}><Tag size={11}/>{typeLabel[p.type]}</span>
              {p.value>0&&<span style={{display:"flex",alignItems:"center",gap:4}}><Percent size={11}/>{p.value}{p.type==="percent"?"%":"R$"} OFF</span>}
              <span style={{display:"flex",alignItems:"center",gap:4}}><Calendar size={11}/>{p.start} → {p.end}</span>
            </div>
          </div>
          <Btn onClick={()=>toggle(p.id)} variant={p.active?"danger":"secondary"} size="sm" icon={p.active?<ToggleRight size={14}/>:<ToggleLeft size={14}/>}>
            {p.active?"Desativar":"Ativar"}
          </Btn>
        </div>
      </Card>)}
    </div>
    <Modal open={showForm} onClose={()=>setShowForm(false)} title="Nova Promoção">
      <Input label="Nome da promoção" value={form.name} onChange={ff("name")} placeholder="Ex: Segunda Feliz" icon={<Tag size={14}/>}/>
      <Select label="Tipo" value={form.type} onChange={ff("type")} options={[{value:"percent",label:"Desconto percentual"},{value:"fixed",label:"Desconto fixo"},{value:"frete",label:"Frete grátis"}]}/>
      {form.type!=="frete"&&<Input label={form.type==="percent"?"Desconto (%)":"Desconto (R$)"} type="number" value={form.value} onChange={ff("value")} icon={<Percent size={14}/>}/>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Data inicial" type="date" value={form.start} onChange={ff("start")} icon={<Calendar size={14}/>}/>
        <Input label="Data final" type="date" value={form.end} onChange={ff("end")} icon={<Calendar size={14}/>}/>
      </div>
      <div style={{display:"flex",gap:10,marginTop:8}}>
        <Btn onClick={save} style={{flex:1,justifyContent:"center"}} icon={<Save size={15}/>}>Criar Promoção</Btn>
        <Btn onClick={()=>setShowForm(false)} variant="secondary" style={{flex:1,justifyContent:"center"}} icon={<X size={15}/>}>Cancelar</Btn>
      </div>
    </Modal>
  </div>;
}

function AdminReports(){
  const {orders,CLIENTS,T}=useApp();
  const [period,setPeriod]=useState("mensal");
  const totalRevenue=orders.reduce((s,o)=>s+o.total,0);
  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Relatórios</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>Análise financeira e operacional</p></div>
      <div style={{display:"flex",gap:8}}>
        {["diario","semanal","mensal","anual"].map(p=><button key={p} onClick={()=>setPeriod(p)} style={{padding:"6px 12px",borderRadius:8,border:`1.5px solid ${period===p?T.primary:"#E2E8F0"}`,background:period===p?T.primary:"#fff",color:period===p?"#fff":"#64748B",fontSize:12,cursor:"pointer",fontWeight:period===p?700:400,textTransform:"capitalize"}}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>)}
        <Btn variant="secondary" size="sm" icon={<Download size={14}/>}>PDF</Btn>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
      <StatCard label="Faturamento" value={`R$ ${totalRevenue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,".")}`} icon={<DollarSign size={18}/>} color="#16A34A" change={12}/>
      <StatCard label="Total Pedidos" value={orders.length} icon={<ShoppingBag size={18}/>} color="#3B82F6" change={8}/>
      <StatCard label="Ticket Médio" value={`R$ ${(totalRevenue/orders.length).toFixed(2).replace(".",",")}`} icon={<Target size={18}/>} color="#F97316"/>
      <StatCard label="Novos Clientes" value={CLIENTS.length} icon={<Users size={18}/>} color="#7C3AED" change={5}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><BarChart3 size={15} color={T.primary}/>Receita por Período</h3>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={period==="mensal"?SALES_MONTHLY:SALES_DAILY}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false}/>
            <XAxis dataKey={period==="mensal"?"mes":"day"} tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}k`}/>
            <Tooltip contentStyle={{borderRadius:10,border:"1px solid #E5E7EB",fontSize:12}} formatter={v=>[`R$ ${v.toFixed(0)}`,""]}/>
            <Bar dataKey={period==="mensal"?"receita":"vendas"} fill={T.primary} radius={[5,5,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><TrendingUp size={15} color={T.primary}/>Produtos Mais Vendidos</h3>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={TOP_PRODS} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false}/>
            <XAxis type="number" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/>
            <YAxis type="category" dataKey="name" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false} width={65}/>
            <Tooltip contentStyle={{borderRadius:10,border:"1px solid #E5E7EB",fontSize:12}}/>
            <Bar dataKey="vendas" fill={T.primary} radius={[0,5,5,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
    <Card>
      <h3 style={{fontSize:14,fontWeight:700,color:"#0F172A",margin:"0 0 16px",display:"flex",alignItems:"center",gap:7}}><FileText size={15} color={T.primary}/>Resumo Financeiro Mensal</h3>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{background:"#F8FAFC",borderBottom:"1px solid #F1F5F9"}}>
          {["Período","Pedidos","Receita Bruta","Ticket Médio","Cancelamentos"].map(h=><th key={h} style={{padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:"#94A3B8",textTransform:"uppercase",letterSpacing:.5}}>{h}</th>)}
        </tr></thead>
        <tbody>{SALES_MONTHLY.slice(0,6).map((m,i)=><tr key={i} style={{borderBottom:"1px solid #F8FAFC"}}>
          <td style={{padding:"10px 14px",fontWeight:700,fontSize:13,color:"#0F172A",display:"flex",alignItems:"center",gap:5}}><Calendar size={12} color="#94A3B8"/>{m.mes}/2025</td>
          <td style={{padding:"10px 14px",fontSize:13,color:"#374151"}}>{m.pedidos}</td>
          <td style={{padding:"10px 14px",fontWeight:700,color:"#16A34A",fontSize:13}}>R$ {m.receita.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,".")}</td>
          <td style={{padding:"10px 14px",fontSize:13,color:"#374151"}}>R$ {(m.receita/m.pedidos).toFixed(2).replace(".",",")}</td>
          <td style={{padding:"10px 14px",fontSize:13,color:"#DC2626",fontWeight:600}}>{Math.floor(m.pedidos*.05)}</td>
        </tr>)}</tbody>
      </table>
    </Card>
  </div>;
}

function AdminSettings(){
  const {theme,setTheme,T,showToast}=useApp();
  const [s,setS]=useState({name:"LanchBox",address:"Rua do Comércio, 123 — Centro",phone:"(35) 9999-9999",email:"contato@lanchbox.com.br",delivery:6.90,minimum:25,time:35,pix:true,credit:true,debit:true,cash:true});
  const ff=k=>e=>setS(p=>({...p,[k]:e.target.type==="checkbox"?e.target.checked:e.target.value}));
  return <div>
    <div style={{marginBottom:22}}><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Configurações</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>Personalize o sistema</p></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:16,display:"flex",alignItems:"center",gap:7}}><Store size={16} color={T.primary}/>Dados da Empresa</h3>
        <Input label="Nome" value={s.name} onChange={ff("name")} icon={<Store size={14}/>}/>
        <Input label="Endereço" value={s.address} onChange={ff("address")} icon={<MapPin size={14}/>}/>
        <Input label="Telefone" value={s.phone} onChange={ff("phone")} icon={<Phone size={14}/>}/>
        <Input label="E-mail" value={s.email} onChange={ff("email")} icon={<Mail size={14}/>}/>
        <Btn onClick={()=>showToast("Dados salvos!")} style={{width:"100%",justifyContent:"center"}} icon={<Save size={14}/>}>Salvar Dados</Btn>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:16,display:"flex",alignItems:"center",gap:7}}><Bike size={16} color={T.primary}/>Configurações de Entrega</h3>
        <Input label="Taxa de Entrega (R$)" type="number" value={s.delivery} onChange={ff("delivery")} icon={<DollarSign size={14}/>}/>
        <Input label="Pedido Mínimo (R$)" type="number" value={s.minimum} onChange={ff("minimum")} icon={<ShoppingBag size={14}/>}/>
        <Input label="Tempo Médio (minutos)" type="number" value={s.time} onChange={ff("time")} icon={<Timer size={14}/>}/>
        <Btn onClick={()=>showToast("Entrega salva!")} style={{width:"100%",justifyContent:"center"}} icon={<Save size={14}/>}>Salvar Entrega</Btn>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:16,display:"flex",alignItems:"center",gap:7}}><Wallet size={16} color={T.primary}/>Formas de Pagamento</h3>
        {[["pix","PIX",<Smartphone size={16}/>],["credit","Cartão de Crédito",<CreditCard size={16}/>],["debit","Cartão de Débito",<CreditCard size={16}/>],["cash","Dinheiro",<Banknote size={16}/>]].map(([k,l,ic])=><label key={k} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderBottom:"1px solid #F8FAFC",cursor:"pointer"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,color:"#374151",fontSize:14}}>{ic}{l}</div>
          <div style={{width:40,height:22,borderRadius:11,background:s[k]?T.primary:"#E2E8F0",position:"relative",transition:"background .2s",cursor:"pointer"}} onClick={()=>setS(p=>({...p,[k]:!p[k]}))}>
            <div style={{width:18,height:18,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:s[k]?20:2,transition:"left .2s",boxShadow:"0 1px 3px rgba(0,0,0,.2)"}}/>
          </div>
        </label>)}
        <Btn onClick={()=>showToast("Pagamentos salvos!")} style={{width:"100%",justifyContent:"center",marginTop:14}} icon={<Save size={14}/>}>Salvar</Btn>
      </Card>
      <Card>
        <h3 style={{fontSize:14,fontWeight:700,marginBottom:16,display:"flex",alignItems:"center",gap:7}}><Sparkles size={16} color={T.primary}/>Tema do Sistema</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:16}}>
          {Object.entries(THEMES).map(([k,t])=><button key={k} onClick={()=>{setTheme(k);showToast(`Tema ${k}!`);}} style={{padding:"12px 8px",borderRadius:12,border:`2px solid ${theme===k?t.primary:"#E2E8F0"}`,background:theme===k?t.primary+"0A":"#fff",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:6,transition:"all .15s"}}>
            <div style={{width:24,height:24,borderRadius:"50%",background:t.primary,border:theme===k?`3px solid ${t.primary}`:"3px solid transparent",outline:`2px solid ${theme===k?t.primary+"50":"transparent"}`,outlineOffset:2}}/>
            <span style={{fontSize:11,fontWeight:600,textTransform:"capitalize",color:theme===k?t.primary:"#6B7280"}}>{k}</span>
          </button>)}
        </div>
        <Btn onClick={()=>showToast("Tema salvo!")} style={{width:"100%",justifyContent:"center"}} icon={<Save size={14}/>}>Salvar Tema</Btn>
      </Card>
    </div>
  </div>;
}

// ─── CLIENT PAGES ─────────────────────────────────────────────────────────────
function ProdCard({p,onAdd}){
  const {favorites,toggleFav,T}=useApp();
  const fav=favorites.includes(p.id);
  return <Card hover onClick={()=>p.available&&onAdd(p)} style={{padding:0,overflow:"hidden",cursor:p.available?"pointer":"not-allowed",opacity:p.available?1:.7}}>
    <div style={{background:p.highlight?T.light:"#F8FAFC",height:96,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",borderBottom:"1px solid #F1F5F9"}}>
      <UtensilsCrossed size={36} color={p.available?T.primary:"#94A3B8"}/>
      {p.promo&&<div style={{position:"absolute",top:8,left:8,background:"#DC2626",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:20,display:"flex",alignItems:"center",gap:3}}><Percent size={9}/>-{p.promo}%</div>}
      {p.highlight&&<div style={{position:"absolute",top:8,right:8+(fav?26:0),background:T.primary,color:"#fff",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:20,display:"flex",alignItems:"center",gap:3}}><Star size={9} fill="#fff"/>Top</div>}
      <button onClick={e=>{e.stopPropagation();toggleFav(p.id);}} style={{position:"absolute",top:8,right:8,background:"#fff",border:"1px solid #E5E7EB",borderRadius:"50%",width:26,height:26,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 1px 4px rgba(0,0,0,.1)"}}>
        <Heart size={12} color={fav?"#DC2626":"#94A3B8"} fill={fav?"#DC2626":"none"}/>
      </button>
    </div>
    <div style={{padding:13}}>
      <h3 style={{margin:"0 0 4px",fontSize:13,fontWeight:700,color:"#0F172A"}}>{p.name}</h3>
      <p style={{margin:"0 0 8px",fontSize:11,color:"#94A3B8",lineHeight:1.4}}>{p.desc.slice(0,55)}…</p>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div>
          {p.promo?<>
            <span style={{fontSize:10,color:"#94A3B8",textDecoration:"line-through",marginRight:3}}>R$ {p.price.toFixed(2).replace(".",",")}</span>
            <span style={{fontSize:14,fontWeight:800,color:T.primary}}>R$ {(p.price*(1-p.promo/100)).toFixed(2).replace(".",",")}</span>
          </>:<span style={{fontSize:14,fontWeight:800,color:T.primary}}>R$ {p.price.toFixed(2).replace(".",",")}</span>}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:3,fontSize:11,color:"#64748B"}}><Star size={10} color="#EAB308" fill="#EAB308"/>{p.rating}</div>
      </div>
      {!p.available&&<div style={{marginTop:7,textAlign:"center",background:"#F1F5F9",borderRadius:6,padding:"3px",fontSize:10,color:"#94A3B8",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}><XCircle size={10}/>Indisponível</div>}
    </div>
  </Card>;
}

function ClientHome(){
  const {products,addToCart,T,setPage}=useApp();
  const highlights=products.filter(p=>p.highlight&&p.available).slice(0,6);
  const popular=[...products].sort((a,b)=>b.sales-a.sales).slice(0,4);
  return <div>
    <Card style={{background:`linear-gradient(135deg,${T.primary} 0%,${T.dark} 100%)`,border:"none",padding:"28px 32px",marginBottom:24,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:-10,top:-10,opacity:.08}}><UtensilsCrossed size={160} color="#fff"/></div>
      <h1 style={{fontSize:24,fontWeight:800,margin:"0 0 8px",color:"#fff"}}>Olá! Que fome boa 😋</h1>
      <p style={{margin:"0 0 20px",fontSize:15,color:"rgba(255,255,255,.85)"}}>Peça agora e receba em até 35 minutos</p>
      <Btn onClick={()=>setPage("client-menu")} style={{background:"#fff",color:T.primary}} icon={<UtensilsCrossed size={15}/>}>Ver Cardápio Completo</Btn>
    </Card>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
      {[["Lanches",<UtensilsCrossed size={22}/>,"client-menu"],["Bebidas",<Coffee size={22}/>,"client-menu"],["Combos",<Layers size={22}/>,"client-menu"],["Promoções",<Tag size={22}/>,"client-menu"]].map(([cat,ic,pg])=>(
        <button key={cat} onClick={()=>setPage(pg)} style={{background:"#fff",borderRadius:14,padding:"16px 12px",border:"1px solid #F1F5F9",cursor:"pointer",textAlign:"center",transition:"all .15s",boxShadow:"0 1px 4px rgba(0,0,0,.06)"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=T.primary;e.currentTarget.style.background=T.light;}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#F1F5F9";e.currentTarget.style.background="#fff";}}>
          <div style={{color:T.primary,display:"flex",justifyContent:"center",marginBottom:7}}>{ic}</div>
          <p style={{margin:0,fontSize:13,fontWeight:600,color:"#374151"}}>{cat}</p>
        </button>
      ))}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
      <Sparkles size={18} color={T.primary}/><h2 style={{fontSize:17,fontWeight:800,color:"#0F172A",margin:0}}>Destaques</h2>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:13,marginBottom:24}}>
      {highlights.map(p=><ProdCard key={p.id} p={p} onAdd={addToCart}/>)}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
      <Flame size={18} color={T.primary}/><h2 style={{fontSize:17,fontWeight:800,color:"#0F172A",margin:0}}>Mais Pedidos</h2>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:13}}>
      {popular.map(p=><ProdCard key={p.id} p={p} onAdd={addToCart}/>)}
    </div>
  </div>;
}

function ClientMenu(){
  const {products,addToCart,T}=useApp();
  const [cat,setCat]=useState("Todos");
  const [search,setSearch]=useState("");
  const [filterQ,setFilterQ]=useState("Todos");
  const cats=["Todos","Lanches","Bebidas","Combos","Sobremesas","Promoções"];
  const catIcons={Todos:<Grid3X3 size={13}/>,Lanches:<UtensilsCrossed size={13}/>,Bebidas:<Coffee size={13}/>,Combos:<Layers size={13}/>,Sobremesas:<Sparkles size={13}/>,Promoções:<Tag size={13}/>};
  const filtered=products.filter(p=>{
    if(cat!=="Todos"&&cat!=="Promoções"&&p.cat!==cat) return false;
    if(cat==="Promoções"&&!p.promo) return false;
    if(search&&!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if(filterQ==="Promoções"&&!p.promo) return false;
    if(filterQ==="Destaques"&&!p.highlight) return false;
    if(filterQ==="Melhor Avaliados"&&p.rating<4.7) return false;
    if(filterQ==="Disponíveis"&&!p.available) return false;
    return true;
  });
  return <div>
    <div style={{marginBottom:20}}><h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Cardápio</h1><p style={{color:"#94A3B8",fontSize:13,margin:"3px 0 0"}}>{filtered.length} produtos disponíveis</p></div>
    <div style={{position:"relative",marginBottom:14}}>
      <Search size={15} style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"#9CA3AF"}}/>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar lanche, bebida ou combo..." style={{width:"100%",padding:"11px 14px 11px 36px",borderRadius:12,border:"1.5px solid #E5E7EB",fontSize:14,outline:"none",boxSizing:"border-box",color:"#111"}} onFocus={e=>e.target.style.borderColor="#9CA3AF"} onBlur={e=>e.target.style.borderColor="#E5E7EB"}/>
    </div>
    <div style={{display:"flex",gap:7,marginBottom:12,flexWrap:"wrap"}}>
      {cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"6px 12px",borderRadius:20,border:`1.5px solid ${cat===c?T.primary:"#E2E8F0"}`,background:cat===c?T.primary:"#fff",color:cat===c?"#fff":"#64748B",fontSize:12,cursor:"pointer",fontWeight:cat===c?700:400,display:"flex",alignItems:"center",gap:5}}>{catIcons[c]}{c}</button>)}
    </div>
    <div style={{display:"flex",gap:7,marginBottom:18,flexWrap:"wrap"}}>
      {["Todos","Promoções","Destaques","Melhor Avaliados","Disponíveis"].map(f=><button key={f} onClick={()=>setFilterQ(f)} style={{padding:"5px 10px",borderRadius:20,border:`1px solid ${filterQ===f?T.primary:"#E2E8F0"}`,background:filterQ===f?T.light:"#fff",color:filterQ===f?T.primary:"#94A3B8",fontSize:11,cursor:"pointer",fontWeight:filterQ===f?700:400,display:"flex",alignItems:"center",gap:4}}>
        {f==="Promoções"&&<Percent size={10}/>}{f==="Destaques"&&<Star size={10}/>}{f==="Melhor Avaliados"&&<ThumbsUp size={10}/>}{f==="Disponíveis"&&<CheckCircle size={10}/>}{f}
      </button>)}
    </div>
    {filtered.length>0?<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:13}}>
      {filtered.map(p=><ProdCard key={p.id} p={p} onAdd={addToCart}/>)}
    </div>:<div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{display:"flex",justifyContent:"center",marginBottom:12,color:"#CBD5E1"}}><Search size={48}/></div>
      <h3 style={{fontSize:16,color:"#64748B",margin:"0 0 6px"}}>Nenhum produto encontrado</h3>
      <p style={{fontSize:13,color:"#94A3B8"}}>Tente outros termos ou filtros</p>
    </div>}
  </div>;
}

function ClientCart(){
  const {cart,removeFromCart,updateQty,clearCart,cartTotal,T,setPage}=useApp();
  const delivery=6.90;
  if(!cart.length) return <div style={{textAlign:"center",padding:"80px 20px"}}>
    <div style={{display:"flex",justifyContent:"center",marginBottom:16,color:"#CBD5E1"}}><ShoppingCart size={56}/></div>
    <h2 style={{fontSize:20,color:"#374151",margin:"0 0 8px"}}>Carrinho vazio</h2>
    <p style={{color:"#94A3B8",marginBottom:20}}>Adicione produtos do cardápio para continuar</p>
    <Btn onClick={()=>setPage("client-menu")} icon={<UtensilsCrossed size={15}/>}>Ver Cardápio</Btn>
  </div>;
  return <div style={{maxWidth:620,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
      <h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Meu Carrinho</h1>
      <Btn onClick={clearCart} variant="danger" size="sm" icon={<Trash2 size={13}/>}>Limpar</Btn>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
      {cart.map(item=><Card key={item.id} style={{padding:14}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:44,height:44,borderRadius:10,background:T.light,display:"flex",alignItems:"center",justifyContent:"center",color:T.primary,flexShrink:0}}><UtensilsCrossed size={20}/></div>
          <div style={{flex:1}}>
            <p style={{margin:0,fontWeight:700,fontSize:14,color:"#0F172A"}}>{item.name}</p>
            <p style={{margin:"2px 0 0",fontSize:12,color:T.primary,fontWeight:600}}>R$ {item.price.toFixed(2).replace(".",",")} cada</p>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <button onClick={()=>updateQty(item.id,item.qty-1)} style={{width:28,height:28,borderRadius:8,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#374151"}}><MinusCircle size={14}/></button>
            <span style={{fontSize:15,fontWeight:800,minWidth:22,textAlign:"center",color:"#0F172A"}}>{item.qty}</span>
            <button onClick={()=>updateQty(item.id,item.qty+1)} style={{width:28,height:28,borderRadius:8,border:`1.5px solid ${T.primary}`,background:T.primary,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff"}}><PlusCircle size={14}/></button>
          </div>
          <p style={{margin:0,fontWeight:800,fontSize:14,color:"#0F172A",minWidth:68,textAlign:"right"}}>R$ {(item.price*item.qty).toFixed(2).replace(".",",")}</p>
          <button onClick={()=>removeFromCart(item.id)} style={{background:"#FEF2F2",border:"none",borderRadius:7,width:28,height:28,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#DC2626"}}><X size={13}/></button>
        </div>
      </Card>)}
    </div>
    <Card>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:9,alignItems:"center"}}>
        <span style={{color:"#64748B",fontSize:14,display:"flex",alignItems:"center",gap:5}}><Receipt size={13}/>Subtotal</span>
        <span style={{fontWeight:600,fontSize:14}}>R$ {cartTotal.toFixed(2).replace(".",",")}</span>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16,paddingBottom:14,borderBottom:"1px solid #F1F5F9",alignItems:"center"}}>
        <span style={{color:"#64748B",fontSize:14,display:"flex",alignItems:"center",gap:5}}><Bike size={13}/>Taxa de entrega</span>
        <span style={{fontWeight:600,fontSize:14}}>R$ {delivery.toFixed(2).replace(".",",")}</span>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:18,alignItems:"center"}}>
        <span style={{fontWeight:800,fontSize:16,color:"#0F172A",display:"flex",alignItems:"center",gap:5}}><DollarSign size={15}/>Total</span>
        <span style={{fontWeight:800,fontSize:19,color:T.primary}}>R$ {(cartTotal+delivery).toFixed(2).replace(".",",")}</span>
      </div>
      <Btn onClick={()=>setPage("client-checkout")} style={{width:"100%",justifyContent:"center"}} size="lg" icon={<CheckCircle size={16}/>}>Finalizar Pedido</Btn>
    </Card>
  </div>;
}

function ClientCheckout(){
  const {cart,cartTotal,placeOrder,T}=useApp();
  const [form,setForm]=useState({street:"",number:"",complement:"",neighborhood:"",city:"Santa Rita do Sapucaí",cep:"",payment:"PIX",obs:""});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const delivery=6.90;
  const payOpts=[{k:"PIX",ic:<Smartphone size={16}/>},{k:"Dinheiro",ic:<Banknote size={16}/>},{k:"Crédito",ic:<CreditCard size={16}/>},{k:"Débito",ic:<CreditCard size={16}/>}];
  return <div style={{maxWidth:620,margin:"0 auto"}}>
    <h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",marginBottom:20}}>Finalizar Pedido</h1>
    <Card style={{marginBottom:14}}>
      <h3 style={{fontSize:14,fontWeight:700,marginBottom:14,display:"flex",alignItems:"center",gap:7,color:"#0F172A"}}><MapPin size={15} color={T.primary}/>Endereço de Entrega</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 100px",gap:12}}>
        <Input label="Rua / Avenida" value={form.street} onChange={ff("street")} placeholder="Rua das Flores" icon={<MapPin size={14}/>}/>
        <Input label="Número" value={form.number} onChange={ff("number")} placeholder="123"/>
      </div>
      <Input label="Complemento" value={form.complement} onChange={ff("complement")} placeholder="Apto, Casa, Bloco..." icon={<Hash size={14}/>}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Bairro" value={form.neighborhood} onChange={ff("neighborhood")} placeholder="Centro" icon={<MapPin size={14}/>}/>
        <Input label="CEP" value={form.cep} onChange={ff("cep")} placeholder="37540-000"/>
      </div>
      <Input label="Cidade" value={form.city} onChange={ff("city")} icon={<Globe size={14}/>}/>
    </Card>
    <Card style={{marginBottom:14}}>
      <h3 style={{fontSize:14,fontWeight:700,marginBottom:14,display:"flex",alignItems:"center",gap:7,color:"#0F172A"}}><Wallet size={15} color={T.primary}/>Forma de Pagamento</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
        {payOpts.map(({k,ic})=><button key={k} onClick={()=>setForm(p=>({...p,payment:k}))} style={{padding:13,borderRadius:12,border:`2px solid ${form.payment===k?T.primary:"#E2E8F0"}`,background:form.payment===k?T.light:"#fff",cursor:"pointer",fontWeight:600,fontSize:14,color:form.payment===k?T.primary:"#374151",display:"flex",alignItems:"center",gap:8,justifyContent:"center",transition:"all .15s"}}>
          <span style={{color:form.payment===k?T.primary:"#94A3B8"}}>{ic}</span>{k}
          {form.payment===k&&<Check size={14}/>}
        </button>)}
      </div>
    </Card>
    <Card style={{marginBottom:14}}>
      <h3 style={{fontSize:14,fontWeight:700,marginBottom:12,display:"flex",alignItems:"center",gap:7,color:"#0F172A"}}><MessageSquare size={15} color={T.primary}/>Observações</h3>
      <textarea value={form.obs} onChange={ff("obs")} placeholder="Sem cebola, ponto da carne, troco para R$50..." rows={3} style={{width:"100%",padding:"9px 13px",borderRadius:9,border:"1.5px solid #E5E7EB",fontSize:14,resize:"vertical",boxSizing:"border-box",outline:"none",color:"#111"}}/>
    </Card>
    <Card>
      <h3 style={{fontSize:14,fontWeight:700,marginBottom:14,display:"flex",alignItems:"center",gap:7,color:"#0F172A"}}><Receipt size={15} color={T.primary}/>Resumo</h3>
      {cart.map(i=><div key={i.id} style={{display:"flex",justifyContent:"space-between",marginBottom:7,alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:7}}><span style={{background:"#F1F5F9",color:"#374151",borderRadius:6,padding:"1px 6px",fontSize:11,fontWeight:700}}>{i.qty}x</span><span style={{fontSize:13,color:"#374151"}}>{i.name}</span></div>
        <span style={{fontSize:13,fontWeight:600,color:"#0F172A"}}>R$ {(i.price*i.qty).toFixed(2).replace(".",",")}</span>
      </div>)}
      <div style={{borderTop:"1px solid #F1F5F9",marginTop:12,paddingTop:12}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:13,color:"#64748B"}}>Subtotal</span><span style={{fontSize:13}}>R$ {cartTotal.toFixed(2).replace(".",",")}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}><span style={{fontSize:13,color:"#64748B"}}>Entrega</span><span style={{fontSize:13}}>R$ {delivery.toFixed(2).replace(".",",")}</span></div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:18}}><span style={{fontSize:16,fontWeight:800,color:"#0F172A"}}>Total</span><span style={{fontSize:18,fontWeight:800,color:T.primary}}>R$ {(cartTotal+delivery).toFixed(2).replace(".",",")}</span></div>
        <Btn onClick={()=>placeOrder(form)} style={{width:"100%",justifyContent:"center"}} size="lg" icon={<Send size={16}/>}>Confirmar Pedido</Btn>
      </div>
    </Card>
  </div>;
}

function ClientOrders(){
  const {orders,user,T}=useApp();
  const [sel,setSel]=useState(null);
  const myOrders=orders.filter(o=>o.clientId===1).slice(0,12);
  return <div>
    <h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",marginBottom:20}}>Meus Pedidos</h1>
    {!myOrders.length?<div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{display:"flex",justifyContent:"center",marginBottom:14,color:"#CBD5E1"}}><Receipt size={52}/></div>
      <h3 style={{fontSize:16,color:"#64748B",margin:"0 0 6px"}}>Nenhum pedido ainda</h3>
      <p style={{fontSize:13,color:"#94A3B8"}}>Faça seu primeiro pedido agora!</p>
    </div>:<div style={{display:"flex",flexDirection:"column",gap:11}}>
      {myOrders.map(o=><Card key={o.id} onClick={()=>setSel(o)} hover style={{cursor:"pointer"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
              <h3 style={{margin:0,fontSize:14,fontWeight:800,color:"#0F172A"}}>{o.id}</h3>
              <StatusBadge status={o.status}/>
            </div>
            <p style={{margin:0,fontSize:12,color:"#94A3B8",display:"flex",alignItems:"center",gap:4}}><Calendar size={11}/>{o.date}<Clock size={11} style={{marginLeft:6}}/>{o.time}</p>
          </div>
          <p style={{margin:0,fontSize:16,fontWeight:800,color:T.primary}}>R$ {o.total.toFixed(2).replace(".",",")}</p>
        </div>
        <p style={{margin:0,fontSize:12,color:"#64748B"}}>{o.products.map(p=>`${p.qty}x ${p.name}`).join(", ").slice(0,80)}</p>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10,paddingTop:10,borderTop:"1px solid #F8FAFC"}}>
          <div style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:"#94A3B8"}}>{o.payment==="PIX"?<Smartphone size={11}/>:<CreditCard size={11}/>}{o.payment}</div>
          <span style={{fontSize:12,color:T.primary,fontWeight:600,display:"flex",alignItems:"center",gap:4}}>Ver detalhes<ArrowRight size={11}/></span>
        </div>
      </Card>)}
    </div>}
    <Modal open={!!sel} onClose={()=>setSel(null)} title={`Pedido ${sel?.id}`} width={500}>
      {sel&&<>
        <div style={{marginBottom:16,display:"flex",gap:10,alignItems:"center"}}>
          <StatusBadge status={sel.status}/>
          <span style={{fontSize:12,color:"#94A3B8",display:"flex",alignItems:"center",gap:4}}><Calendar size={11}/>{sel.date}<Clock size={11} style={{marginLeft:4}}/>{sel.time}</span>
        </div>
        <div style={{marginBottom:16}}>
          {sel.products.map((p,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #F1F5F9",alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}><span style={{background:"#F1F5F9",borderRadius:6,padding:"1px 6px",fontSize:11,fontWeight:700,color:"#374151"}}>{p.qty}x</span><span style={{fontSize:13,color:"#374151"}}>{p.name}</span></div>
            <span style={{fontSize:13,fontWeight:700,color:"#0F172A"}}>R$ {(p.price*p.qty).toFixed(2).replace(".",",")}</span>
          </div>)}
          <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",borderTop:"2px solid #F1F5F9",marginTop:3}}>
            <span style={{fontWeight:800,fontSize:15}}>Total</span>
            <span style={{fontWeight:800,fontSize:16,color:T.primary}}>R$ {sel.total.toFixed(2).replace(".",",")}</span>
          </div>
        </div>
        <h4 style={{fontSize:13,fontWeight:700,margin:"0 0 14px",display:"flex",alignItems:"center",gap:6,color:"#374151"}}><Truck size={14}/>Acompanhamento do pedido</h4>
        <div style={{display:"flex",alignItems:"flex-start",position:"relative",paddingBottom:4}}>
          <div style={{position:"absolute",top:13,left:13,right:13,height:2,background:"#E2E8F0"}}/>
          <div style={{position:"absolute",top:13,left:13,width:`${Math.max(0,STATUS_FLOW.indexOf(sel.status))/(STATUS_FLOW.length-1)*100}%`,height:2,background:T.primary,transition:"width .5s",zIndex:1}}/>
          {STATUS_FLOW.map((s,i)=>{
            const done=STATUS_FLOW.indexOf(sel.status)>=i;
            return <div key={s} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",zIndex:2}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:done?T.primary:"#E2E8F0",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .3s",border:`3px solid ${done?T.primary:"#E2E8F0"}`}}>
                {done?<Check size={12} color="#fff"/>:<span style={{fontSize:9,fontWeight:700,color:"#94A3B8"}}>{i+1}</span>}
              </div>
              <p style={{fontSize:9,color:done?T.primary:"#94A3B8",marginTop:5,textAlign:"center",lineHeight:1.3,fontWeight:done?600:400}}>{s}</p>
            </div>;
          })}
        </div>
      </>}
    </Modal>
  </div>;
}

function ClientFavorites(){
  const {favorites,products,addToCart,T}=useApp();
  const favP=products.filter(p=>favorites.includes(p.id));
  return <div>
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20}}>
      <Heart size={22} color={T.primary} fill={T.primary}/>
      <h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",margin:0}}>Favoritos</h1>
      {favP.length>0&&<Badge color={T.primary}>{favP.length}</Badge>}
    </div>
    {!favP.length?<div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{display:"flex",justifyContent:"center",marginBottom:14,color:"#CBD5E1"}}><Heart size={52}/></div>
      <h3 style={{fontSize:16,color:"#64748B",margin:"0 0 6px"}}>Nenhum favorito ainda</h3>
      <p style={{fontSize:13,color:"#94A3B8"}}>Toque no coração nos produtos para favoritar</p>
    </div>:<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:13}}>
      {favP.map(p=><ProdCard key={p.id} p={p} onAdd={addToCart}/>)}
    </div>}
  </div>;
}

function ClientProfile(){
  const {user,showToast,orders,T}=useApp();
  const [form,setForm]=useState({name:user?.name||"",email:user?.email||"",phone:"(35) 9999-1234"});
  const ff=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const myOrders=orders.filter(o=>o.clientId===1);
  const spent=myOrders.reduce((s,o)=>s+o.total,0);
  return <div style={{maxWidth:580,margin:"0 auto"}}>
    <h1 style={{fontSize:22,fontWeight:800,color:"#0F172A",marginBottom:20}}>Meu Perfil</h1>
    <Card style={{marginBottom:14}}>
      <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20,paddingBottom:18,borderBottom:"1px solid #F1F5F9"}}>
        <Avatar name={user?.name} size={60}/>
        <div>
          <h2 style={{margin:0,fontSize:19,fontWeight:800,color:"#0F172A"}}>{user?.name}</h2>
          <p style={{margin:"3px 0 6px",color:"#64748B",fontSize:13,display:"flex",alignItems:"center",gap:4}}><Mail size={12}/>{user?.email}</p>
          <Badge color={T.primary}>Cliente Verificado</Badge>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}}>
        {[[myOrders.length,"Pedidos",<ShoppingBag size={16}/>,"#3B82F6"],[`R$ ${spent.toFixed(0)}`,"Total Gasto",<DollarSign size={16}/>,"#16A34A"],["4.9 ★","Avaliação",<Star size={16}/>,"#EAB308"]].map(([v,l,ic,c])=><div key={l} style={{textAlign:"center",padding:12,background:"#F8FAFC",borderRadius:10,border:"1px solid #F1F5F9"}}>
          <div style={{display:"flex",justifyContent:"center",marginBottom:5,color:c}}>{ic}</div>
          <p style={{fontSize:18,fontWeight:800,color:"#0F172A",margin:"0 0 2px"}}>{v}</p>
          <p style={{fontSize:11,color:"#94A3B8",margin:0}}>{l}</p>
        </div>)}
      </div>
      <Input label="Nome completo" value={form.name} onChange={ff("name")} icon={<User size={14}/>}/>
      <Input label="E-mail" value={form.email} onChange={ff("email")} icon={<Mail size={14}/>}/>
      <Input label="Telefone" value={form.phone} onChange={ff("phone")} icon={<Phone size={14}/>}/>
      <Btn onClick={()=>showToast("Perfil atualizado!")} style={{width:"100%",justifyContent:"center"}} icon={<Save size={14}/>}>Salvar Alterações</Btn>
    </Card>
  </div>;
}

// ─── ROUTER ──────────────────────────────────────────────────────────────────
function Router(){
  const {user,page}=useApp();
  if(!user) return page==="register"?<RegisterPage/>:<LoginPage/>;
  const adminMap={"admin-dashboard":<AdminDashboard/>,"admin-orders":<AdminOrders/>,"admin-clients":<AdminClients/>,"admin-products":<AdminProducts/>,"admin-promos":<AdminPromos/>,"admin-reports":<AdminReports/>,"admin-settings":<AdminSettings/>};
  const clientMap={"client-home":<ClientHome/>,"client-menu":<ClientMenu/>,"client-cart":<ClientCart/>,"client-checkout":<ClientCheckout/>,"client-orders":<ClientOrders/>,"client-favorites":<ClientFavorites/>,"client-profile":<ClientProfile/>};
  const isAdmin=user.role==="admin";
  const nav=isAdmin?ADMIN_NAV:CLIENT_NAV;
  const content=(isAdmin?adminMap:clientMap)[page]||(isAdmin?adminMap["admin-dashboard"]:clientMap["client-home"]);
  return <Layout nav={nav}>{content}</Layout>;
}

export default function App(){
  return <AppProvider>
    <style>{`
      *{box-sizing:border-box;margin:0;padding:0;}
      body{font-family:'Inter',system-ui,-apple-system,sans-serif;background:#F8FAFC;-webkit-font-smoothing:antialiased;}
      @keyframes fadeSlide{from{transform:translateY(8px);opacity:0}to{transform:translateY(0);opacity:1}}
      @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
      ::-webkit-scrollbar{width:5px;height:5px}
      ::-webkit-scrollbar-track{background:#F8FAFC}
      ::-webkit-scrollbar-thumb{background:#E2E8F0;border-radius:3px}
      ::-webkit-scrollbar-thumb:hover{background:#CBD5E1}
      input,select,textarea{font-family:inherit;}
      button{font-family:inherit;}
    `}</style>
    <Router/>
    <Toast/>
  </AppProvider>;
}
