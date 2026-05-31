'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Menu, Search, Bell, UserCircle, ChevronDown, ShoppingBag, Truck, Utensils,
  Pizza, Beef, Soup, Sandwich, Salad, Coffee, CakeSlice, Baby, Package,
  Plus, Minus, X, CreditCard, Banknote, Gift, Keyboard, MoreHorizontal,
  Printer, RefreshCw, Settings, Volume2, Timer, CheckCircle2, FileText,
  ChefHat, Users, BarChart3, ClipboardList, BadgeDollarSign, Save, RotateCcw,
  Trash2
} from 'lucide-react'

const STORAGE_KEY = 'wow-pos-orange-pug-ui-v7'
const LOGO = '/wow-pug-logo.png'

const defaultMenu = [
  { id: 101, name: 'Mozzarella Sticks', category: 'Appetizers', price: 8.99, stock: 80, cost: 2.75, prepMinutes: 7, image: '🧀', modifiers: 'Marinara, Ranch, Extra Sauce, No Sauce' },
  { id: 102, name: 'Chicken Wings', category: 'Appetizers', price: 9.99, stock: 100, cost: 4.25, prepMinutes: 12, image: '🍗', modifiers: 'Buffalo, Mild, Hot, BBQ, Garlic Parm, Ranch, Blue Cheese, Extra Crispy' },
  { id: 103, name: 'Garlic Bread', category: 'Appetizers', price: 5.99, stock: 80, cost: 1.20, prepMinutes: 6, image: '🥖', modifiers: 'Extra Butter, Cheese, Marinara Side, No Garlic' },
  { id: 201, name: 'Cheeseburger', category: 'Burgers', price: 12.99, stock: 90, cost: 4.25, prepMinutes: 12, image: '🍔', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, No Onion, No Tomato, Extra Cheese, Add Bacon' },
  { id: 202, name: 'Bacon Burger', category: 'Burgers', price: 14.99, stock: 80, cost: 5.10, prepMinutes: 13, image: '🍔', modifiers: 'Rare, Medium, Well Done, Extra Bacon, No Bacon, No Pickles, Add Avocado' },
  { id: 301, name: 'Chicken Sandwich', category: 'Sandwiches', price: 12.49, stock: 85, cost: 4.00, prepMinutes: 10, image: '🥪', modifiers: 'Grilled, Crispy, Buffalo, No Lettuce, No Tomato, Add Cheese, Add Bacon' },
  { id: 302, name: 'Turkey Club', category: 'Sandwiches', price: 11.99, stock: 70, cost: 3.90, prepMinutes: 8, image: '🥪', modifiers: 'White Toast, Wheat Toast, No Bacon, Extra Bacon, Mayo Side, No Tomato' },
  { id: 401, name: 'Cheese Pizza', category: 'Pizza', price: 12.99, stock: 60, cost: 4.25, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Cheese, Mushrooms, Onions' },
  { id: 402, name: 'Pepperoni Pizza', category: 'Pizza', price: 14.99, stock: 60, cost: 5.10, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Pepperoni, Extra Cheese' },
  { id: 403, name: 'Veggie Pizza', category: 'Pizza', price: 14.99, stock: 60, cost: 5.00, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, No Olives, Extra Peppers' },
  { id: 404, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 15.99, stock: 50, cost: 5.80, prepMinutes: 17, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra BBQ, No Onion, Extra Chicken' },
  { id: 405, name: 'Meat Lovers Pizza', category: 'Pizza', price: 16.99, stock: 50, cost: 6.20, prepMinutes: 18, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Meat, Well Done, Light Sauce' },
  { id: 406, name: 'Hawaiian Pizza', category: 'Pizza', price: 14.99, stock: 50, cost: 5.10, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", No Pineapple, Extra Ham' },
  { id: 407, name: 'Buffalo Chicken Pizza', category: 'Pizza', price: 15.99, stock: 50, cost: 5.75, prepMinutes: 17, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Ranch Drizzle, Blue Cheese, Extra Buffalo' },
  { id: 408, name: 'White Garlic Pizza', category: 'Pizza', price: 14.99, stock: 50, cost: 5.30, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Garlic, No Ricotta' },
  { id: 409, name: 'Margherita Pizza', category: 'Pizza', price: 13.99, stock: 50, cost: 4.90, prepMinutes: 15, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Basil, Light Sauce' },
  { id: 410, name: 'Create Your Own', category: 'Pizza', price: 0, stock: 999, cost: 0, prepMinutes: 16, image: '🐶', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Cheese, Sausage, Mushrooms, Green Peppers, Onions, Black Olives' },
  { id: 501, name: 'Chicken Alfredo', category: 'Entrees', price: 17.99, stock: 60, cost: 6.10, prepMinutes: 16, image: '🍝', modifiers: 'Add Broccoli, Extra Sauce, Light Sauce, Gluten Free Pasta, No Parmesan' },
  { id: 502, name: 'Steak Frites', category: 'Entrees', price: 24.99, stock: 35, cost: 10.50, prepMinutes: 20, image: '🥩', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, No Fries, Side Salad' },
  { id: 601, name: 'Caesar Salad', category: 'Salads', price: 10.99, stock: 70, cost: 3.25, prepMinutes: 6, image: '🥗', modifiers: 'Add Chicken, Add Shrimp, No Croutons, Dressing Side, Extra Dressing' },
  { id: 701, name: 'French Fries', category: 'Sides', price: 4.99, stock: 150, cost: 1.10, prepMinutes: 5, image: '🍟', modifiers: 'No Salt, Extra Crispy, Cheese, Bacon, Ranch' },
  { id: 801, name: 'Kids Nuggets', category: 'Kids Menu', price: 7.99, stock: 80, cost: 2.10, prepMinutes: 8, image: '🍗', modifiers: 'Fries, Applesauce, Ranch, BBQ, Honey Mustard' },
  { id: 901, name: 'Coca Cola', category: 'Drinks', price: 2.00, stock: 200, cost: 0.45, prepMinutes: 1, image: '🥤', modifiers: 'No Ice, Light Ice, Extra Ice' },
  { id: 902, name: 'Coffee', category: 'Drinks', price: 3.25, stock: 150, cost: 0.55, prepMinutes: 3, image: '☕', modifiers: 'Regular, Decaf, Cream, Sugar, Oat Milk, Almond Milk' },
  { id: 1001, name: 'Chocolate Cake', category: 'Desserts', price: 7.99, stock: 30, cost: 2.15, prepMinutes: 4, image: '🍰', modifiers: 'Whipped Cream, Ice Cream, No Whip, Extra Chocolate' },
]

const defaultState = {
  menu: defaultMenu,
  categories: ['Pizza','Burgers','Appetizers','Salads','Sandwiches','Entrees','Sides','Desserts','Drinks','Kids Menu','Sauces','Merch'],
  employees: [
    { id: 1, name: 'Manager', pin: '1111', role: 'Manager', sales: 0, tips: 0 },
    { id: 2, name: 'Server', pin: '2222', role: 'Server', sales: 0, tips: 0 }
  ],
  tables: ['T1','T2','T3','BAR'].map(id=>({id,status:'Available'})),
  orders: [],
  payments: [],
  refunds: [],
  kitchenTickets: [],
  completedKitchenTickets: [],
  customers: [],
  cashLog: [],
  settings: {
    restaurantName: 'WOW Restaurant POS',
    taxRate: 0.0825,
    redAlertGraceMinutes: 5,
    receiptFooter: 'Thanks for choosing WOW.'
  }
}

const money = n => Number(n || 0).toLocaleString('en-US',{style:'currency',currency:'USD'})
const uid = p => `${p}-${Date.now().toString().slice(-5)}`
const mods = item => String(item.modifiers || '').split(',').map(x=>x.trim()).filter(Boolean)
function getTotals(cart, settings){
  const subtotal = cart.reduce((s,i)=>s+(Number(i.price)*Number(i.qty)),0)
  const tax = subtotal * Number(settings.taxRate || 0)
  return { subtotal, tax, preTipTotal: subtotal + tax, total: subtotal + tax }
}

export default function Home(){
  const [state,setState]=useState(defaultState)
  const [loaded,setLoaded]=useState(false)
  const [view,setView]=useState('Register')
  const [cart,setCart]=useState([])
  const [category,setCategory]=useState('Pizza')
  const [qty,setQty]=useState(1)
  const [search,setSearch]=useState('')
  const [drawer,setDrawer]=useState(false)
  const [modifierItem,setModifierItem]=useState(null)
  const [paymentOpen,setPaymentOpen]=useState(false)
  const [receipt,setReceipt]=useState(null)
  const [employeeId,setEmployeeId]=useState(1)
  const [toast,setToast]=useState('')

  useEffect(()=>{try{const saved=localStorage.getItem(STORAGE_KEY); if(saved)setState(JSON.parse(saved))}catch{} setLoaded(true)},[])
  useEffect(()=>{if(loaded)localStorage.setItem(STORAGE_KEY,JSON.stringify(state))},[state,loaded])

  const employee=state.employees.find(e=>e.id===Number(employeeId)) || state.employees[0]
  const totals=getTotals(cart,state.settings)
  const items=useMemo(()=>state.menu.filter(i=>(i.category===category || category==='All') && i.name.toLowerCase().includes(search.toLowerCase())),[state.menu,category,search])
  const sales=state.payments.reduce((s,p)=>s+p.total,0)
  const tips=state.payments.reduce((s,p)=>s+Number(p.tip||0),0)

  function patch(obj){setState(prev=>({...prev,...obj}))}
  function notify(m){setToast(m);setTimeout(()=>setToast(''),2200)}

  function addItem(item, chosenModifier=null, finalPrice=null){
    if(mods(item).length && chosenModifier===null){setModifierItem(item);return}
    const price = item.price === 0 && finalPrice===null ? Number(prompt('Enter custom price','0')||0) : Number(finalPrice ?? item.price)
    const line={...item,price,qty,lineId:uid('L'),selectedModifier:chosenModifier || mods(item)[0] || ''}
    const existing=cart.find(x=>x.id===line.id && x.selectedModifier===line.selectedModifier && x.price===line.price)
    if(existing)setCart(cart.map(x=>x.lineId===existing.lineId?{...x,qty:x.qty+qty}:x))
    else setCart([...cart,line])
    setModifierItem(null)
  }

  function updateQty(lineId,delta){setCart(cart.map(i=>i.lineId===lineId?{...i,qty:Math.max(0,i.qty+delta)}:i).filter(i=>i.qty>0))}
  function sendKitchen(sourceCart=cart, paymentId=null){
    if(!sourceCart.length)return
    const ticket={id:uid('K'),paymentId,items:sourceCart,table:'DINE IN',server:employee.name,status:'New',createdAt:new Date().toISOString(),targetMinutes:Math.max(...sourceCart.map(i=>Number(i.prepMinutes||10)),10)}
    patch({kitchenTickets:[ticket,...state.kitchenTickets]})
  }
  function saveOrder(){if(!cart.length)return notify('Add items first');patch({orders:[{id:uid('ORD'),items:cart,total:totals.total,createdAt:new Date().toISOString()},...state.orders]});notify('Order saved')}
  function payNow(tender='Cash'){
    if(!cart.length)return notify('No order to pay')
    const payment={id:uid('PAY'),items:cart,paymentMode:tender,server:employee.name,subtotal:totals.subtotal,tax:totals.tax,preTipTotal:totals.preTipTotal,total:totals.preTipTotal,tip:0,tipStatus:'Pending',createdAt:new Date().toISOString()}
    const ticket={id:uid('K'),paymentId:payment.id,items:cart,table:'DINE IN',server:employee.name,status:'New',createdAt:new Date().toISOString(),targetMinutes:Math.max(...cart.map(i=>Number(i.prepMinutes||10)),10)}
    patch({payments:[payment,...state.payments],kitchenTickets:[ticket,...state.kitchenTickets],employees:state.employees.map(e=>e.id===employee.id?{...e,sales:Number(e.sales||0)+payment.total}:e)})
    setReceipt(payment);setCart([]);setPaymentOpen(false);notify('Paid and sent to kitchen')
  }

  return <div className="h-screen overflow-hidden bg-[#fff4ed] text-[#1b1512]">
    {toast&&<div className="fixed right-5 top-5 z-[100] rounded-2xl bg-[#1b1512] px-5 py-3 text-white shadow-xl">{toast}</div>}
    {drawer&&<Drawer view={view} setView={setView} close={()=>setDrawer(false)} />}
    {modifierItem&&<ModifierModal item={modifierItem} close={()=>setModifierItem(null)} addItem={addItem}/>}
    {paymentOpen&&<PaymentScreen cart={cart} totals={totals} close={()=>setPaymentOpen(false)} payNow={payNow}/>}
    {receipt&&<ReceiptModal payment={receipt} close={()=>setReceipt(null)} settings={state.settings}/>}

    <div className="h-full">
      <TopBar view={view} search={search} setSearch={setSearch} openDrawer={()=>setDrawer(true)} employee={employee} sales={sales} tips={tips}/>
      {view==='Register'&&<RegisterScreen {...{state,cart,setCart,category,setCategory,qty,setQty,items,totals,addItem,updateQty,saveOrder,sendKitchen,setPaymentOpen}}/>}
      {view==='Kitchen'&&<KitchenScreen state={state} patch={patch}/>}
      {view==='Orders'&&<OrdersScreen state={state} setCart={setCart} setView={setView}/>}
      {view==='Inventory'&&<InventoryScreen state={state} patch={patch}/>}
      {view==='Employees'&&<EmployeesScreen state={state}/>}
      {view==='Reports'&&<ReportsScreen state={state}/>}
      {view==='Settings'&&<SettingsScreen state={state} patch={patch}/>}
    </div>
  </div>
}

function TopBar({view,search,setSearch,openDrawer,employee,sales,tips}){
  return <div className="h-20 bg-gradient-to-r from-[#f4512c] via-[#ff6338] to-[#ff7a48] text-white shadow-xl">
    <div className="flex h-full items-center gap-4 px-5">
      <button onClick={openDrawer} className="rounded-2xl p-2 hover:bg-white/15"><Menu className="h-7 w-7"/></button>
      <img src={LOGO} alt="WOW pug logo" className="h-16 w-16 rounded-2xl bg-white/20 object-cover shadow" />
      <div className="mr-6">
        <div className="text-4xl font-black tracking-tight">WOW <span className="text-lg align-top">POS</span></div>
        <div className="-mt-1 text-sm font-bold text-white/85">{view}</div>
      </div>
      <ServiceToggle/>
      <div className="ml-auto flex w-[360px] items-center gap-2 rounded-2xl bg-white px-4 py-3 text-slate-500 shadow-inner">
        <Search className="h-5 w-5"/>
        <input className="w-full bg-transparent" placeholder="Search items" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      <button className="relative rounded-2xl bg-white/15 p-3"><Bell className="h-6 w-6"/><span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-2 text-xs">3</span></button>
      <button className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-3"><UserCircle className="h-6 w-6"/>{employee?.name}<ChevronDown className="h-4 w-4"/></button>
    </div>
  </div>
}

function ServiceToggle(){
  const [mode,setMode]=useState('Dine In')
  const opts=[['Dine In',ShoppingBag],['Take Out',Package],['Delivery',Truck]]
  return <div className="flex rounded-2xl bg-white p-1 text-[#1b1512] shadow">
    {opts.map(([o,Icon])=><button key={o} onClick={()=>setMode(o)} className={`flex items-center gap-2 rounded-xl px-5 py-3 font-bold ${mode===o?'bg-[#fff0e9] text-[#f4512c]':'text-[#1b1512]'}`}><Icon className="h-4 w-4"/>{o}</button>)}
  </div>
}

function RegisterScreen({state,cart,setCart,category,setCategory,qty,setQty,items,totals,addItem,updateQty,saveOrder,sendKitchen,setPaymentOpen}){
  const quick=[totals.preTipTotal,Math.ceil(totals.preTipTotal/10)*10,50]
  return <div className="grid h-[calc(100vh-80px)] grid-cols-[310px_190px_1fr] gap-3 p-3">
    <aside className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-xl">
      <div className="flex h-16 items-center justify-between border-b bg-white px-4">
        <b className="text-lg">Current Order</b><span className="text-[#f4512c] font-black">#{1007}</span><MoreHorizontal/>
      </div>
      <div className="h-[calc(100%-245px)] overflow-auto">
        {cart.length===0&&<div className="p-6 text-center text-slate-400">No items yet</div>}
        {cart.map(i=><div key={i.lineId} className="border-b p-4">
          <div className="flex justify-between gap-2"><div><b>{i.qty}</b><span className="ml-4 font-black">{i.name}</span><div className="ml-8 mt-1 text-sm text-slate-500">{i.selectedModifier}</div></div><b>{money(i.qty*i.price)}</b></div>
          <div className="mt-2 flex justify-end gap-3 text-sm"><button onClick={()=>updateQty(i.lineId,-1)}>-</button><button onClick={()=>updateQty(i.lineId,1)}>+</button><button onClick={()=>setCart(cart.filter(x=>x.lineId!==i.lineId))}><Trash2 className="h-4 w-4"/></button></div>
        </div>)}
      </div>
      <div className="border-t bg-white p-4">
        <button className="mb-3 rounded-xl border border-orange-200 px-4 py-2 text-sm font-bold text-[#f4512c]">+ Add Customer</button>
        <Line l="Subtotal" v={money(totals.subtotal)}/>
        <Line l="Tax (8.25%)" v={money(totals.tax)}/>
        <Line l="Total" v={money(totals.preTipTotal)} bold orange/>
        <button onClick={()=>setPaymentOpen(true)} className="mt-4 flex w-full items-center justify-center gap-4 rounded-2xl bg-[#f4512c] py-4 text-xl font-black text-white shadow-lg hover:bg-[#df4024]">Pay {money(totals.preTipTotal)} →</button>
        <div className="mt-3 grid grid-cols-4 gap-2">{quick.map((v,i)=><button key={i} onClick={()=>setPaymentOpen(true)} className="rounded-xl border bg-[#fff7f2] py-3 text-sm font-bold">{money(v)}</button>)}<button onClick={()=>setPaymentOpen(true)} className="rounded-xl border bg-[#fff7f2] py-3 text-sm font-bold">Custom</button></div>
        <button onClick={saveOrder} className="mt-2 w-full rounded-xl border py-2 font-bold">Save</button>
        <button onClick={()=>sendKitchen()} className="mt-2 w-full rounded-xl border border-[#f4512c] py-2 font-bold text-[#f4512c]">Send Kitchen</button>
      </div>
    </aside>

    <aside className="overflow-auto rounded-3xl border border-orange-200 bg-white p-3 shadow-xl">
      {state.categories.map(c=>{
        const iconMap={Pizza:Pizza,Burgers:Beef,Appetizers:Soup,Salads:Salad,Sandwiches:Sandwich,Entrees:Utensils,Sides:Package,Desserts:CakeSlice,Drinks:Coffee,'Kids Menu':Baby}
        const Icon=iconMap[c]||Package
        return <button key={c} onClick={()=>setCategory(c)} className={`mb-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-bold ${category===c?'border border-[#f4512c] bg-[#fff0e9] text-[#f4512c]':'hover:bg-orange-50'}`}><Icon className="h-5 w-5"/>{c}</button>
      })}
    </aside>

    <main className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-xl">
      <div className="flex h-16 items-center gap-4 border-b bg-white px-6">
        <b>QTY</b>{[1,2,3,4,5,6,7,8,9,10].map(n=><button key={n} onClick={()=>setQty(n)} className={`h-10 w-12 rounded-xl font-bold ${qty===n?'bg-[#f4512c] text-white':'border bg-white'}`}>{n}</button>)}<button className="rounded-xl border px-5 py-2 font-bold">Custom</button>
      </div>
      <div className="grid grid-cols-4 gap-4 overflow-auto p-6">
        {items.map((item,idx)=><button key={item.id} onClick={()=>addItem(item)} className={`group overflow-hidden rounded-2xl border bg-white text-left shadow transition hover:-translate-y-1 hover:border-[#f4512c] hover:shadow-xl ${idx===1?'ring-2 ring-[#f4512c]':''}`}>
          <div className="grid h-32 place-items-center bg-gradient-to-br from-[#fff0e9] to-[#ffd6c7] text-7xl">{item.image==='🐶'?<img src={LOGO} alt="pug" className="h-full w-full object-cover"/>:item.image}</div>
          <div className="p-4"><div className="font-black">{item.name}</div><div className="mt-3 font-black text-[#f4512c]">{item.price?money(item.price):'$0.00+'}</div></div>
        </button>)}
      </div>
    </main>
  </div>
}

function ModifierModal({item,close,addItem}){
  const [selected,setSelected]=useState(mods(item)[0]||'')
  const [q,setQ]=useState(1)
  const addOns=['Extra Cheese $1.50','Mushrooms $1.25','Onions $1.00','Sausage $1.50','Green Peppers $1.00','Black Olives $1.00']
  const finalPrice=Number(item.price)+(selected.includes('Large')?2:0)
  return <div className="fixed inset-0 z-[80] grid place-items-end bg-black/40">
    <div className="h-[78vh] w-full rounded-t-3xl border-t-4 border-[#f4512c] bg-white p-6 shadow-2xl">
      <div className="flex items-start justify-between"><button onClick={close}><X/></button><div><h2 className="text-2xl font-black">{item.name}</h2><div className="text-sm text-[#f4512c]">{selected}</div></div><b className="text-2xl">{money(item.price)}</b></div>
      <div className="mt-6 grid gap-5">
        <Section title="Choose Size">{mods(item).slice(0,4).map(m=><Option key={m} text={m} selected={selected===m} onClick={()=>setSelected(m)}/>)}</Section>
        <Section title="Choose Crust"><Option text="Regular Crust" selected/><Option text="Thin Crust"/><Option text="Gluten Free +$2.50"/></Section>
        <div><b className="text-sm uppercase">Add Toppings</b><div className="mt-3 grid grid-cols-2 gap-3">{addOns.map(a=><label key={a} className="flex items-center justify-between rounded-xl border p-3"><span><input type="checkbox" className="mr-2 accent-[#f4512c]"/>{a.split('$')[0]}</span><span>${a.split('$')[1]||''}</span></label>)}</div></div>
      </div>
      <div className="absolute bottom-5 left-6 right-6 flex items-center gap-5"><button onClick={()=>setQ(Math.max(1,q-1))} className="rounded-xl border px-5 py-3"><Minus/></button><b>{q}</b><button onClick={()=>setQ(q+1)} className="rounded-xl border px-5 py-3"><Plus/></button><button onClick={()=>addItem({...item},selected,finalPrice)} className="ml-auto rounded-2xl bg-[#f4512c] px-24 py-4 text-xl font-black text-white">Add to Order {money(finalPrice)}</button></div>
    </div>
  </div>
}

function Section({title,children}){return <div><b className="text-sm uppercase">{title}</b><div className="mt-3 grid grid-cols-4 gap-3">{children}</div></div>}
function Option({text,selected,onClick}){return <button onClick={onClick} className={`rounded-xl border px-4 py-3 text-left ${selected?'border-[#f4512c] bg-[#fff0e9] text-[#f4512c]':'bg-white'}`}>{text}</button>}

function PaymentScreen({cart,totals,close,payNow}){
  const [split,setSplit]=useState(false)
  return <div className="fixed inset-0 z-[70] bg-white">
    <div className="flex h-16 items-center border-b px-5"><button onClick={close}>‹ Back to Register</button><b className="mx-auto text-xl">Payment</b><span className="text-sm">Order #{1007}</span></div>
    <div className="grid h-[calc(100%-64px)] grid-cols-[320px_1fr]">
      <aside className="border-r bg-[#fff7f2] p-8"><div className="text-slate-500">Total Due</div><div className="text-5xl font-black text-[#f4512c]">{money(totals.preTipTotal)}</div><label className="mt-8 flex gap-3"><input type="checkbox" checked={split} onChange={e=>setSplit(e.target.checked)} className="accent-[#f4512c]"/>Split Payment</label><Line l="Remaining" v={money(totals.preTipTotal)} bold/></aside>
      <main className="p-10">
        {!split?<div className="grid max-w-xl grid-cols-2 gap-8"><button onClick={()=>payNow('Card')} className="rounded-3xl border bg-[#fff7f2] p-12 text-center shadow hover:border-[#f4512c]"><CreditCard className="mx-auto mb-5 h-16 w-16 text-[#f4512c]"/><b>Card</b><div className="mt-2 text-sm">Tap, Insert or Swipe</div></button><button onClick={()=>payNow('Cash')} className="rounded-3xl border bg-[#fff7f2] p-12 text-center shadow hover:border-[#f4512c]"><Banknote className="mx-auto mb-5 h-16 w-16 text-green-600"/><b>Cash</b><div className="mt-2 text-sm">Enter Cash Amount</div></button></div>:<SplitPayment totals={totals} payNow={payNow}/>}
        <div className="mt-10 grid max-w-xl grid-cols-3 gap-3"><button className="rounded-xl border p-4"><Gift className="mx-auto"/>Gift Card</button><button className="rounded-xl border p-4"><Keyboard className="mx-auto"/>Manual Card Entry</button><button className="rounded-xl border p-4">Other Payment</button></div>
        <button onClick={close} className="absolute bottom-6 left-[350px] right-6 rounded-xl border border-[#f4512c] py-4 font-bold text-[#f4512c]">Cancel Payment</button>
      </main>
    </div>
  </div>
}

function SplitPayment({totals,payNow}){const[ways,setWays]=useState(3);return <div className="max-w-xl"><div className="text-center"><b>{ways} Way Split Amount</b><div className="text-5xl">{money(totals.preTipTotal/ways)}</div></div><div className="mt-8 grid grid-cols-3 gap-3">{[2,3,4,5,6].map(n=><button key={n} onClick={()=>setWays(n)} className={`rounded-xl border p-5 font-bold ${ways===n?'bg-[#f4512c] text-white':''}`}>{n} Ways</button>)}<button className="col-span-3 rounded-xl border p-5">Custom</button></div><button onClick={()=>payNow('Split Payment')} className="mt-12 w-full rounded-xl bg-[#f4512c] py-4 font-black text-white">Pay</button></div>}

function KitchenScreen({state,patch}){
  const [now,setNow]=useState(Date.now())
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
  function secs(k){return Math.max(0,Math.floor((now-new Date(k.createdAt).getTime())/1000))}
  function fmt(k){const s=secs(k),m=Math.floor(s/60);return `${m} mins`}
  function statusClass(k){const min=secs(k)/60;if(min>=(k.targetMinutes||10)+Number(state.settings.redAlertGraceMinutes||5))return 'border-red-400 bg-red-100';if(min>=(k.targetMinutes||10))return 'border-orange-400 bg-orange-100';if(k.status==='Ready')return 'border-green-400 bg-green-100';return 'bg-white'}
  function update(k,status){patch({kitchenTickets:state.kitchenTickets.map(x=>x.id===k.id?{...x,status}:x)})}
  function complete(k){patch({kitchenTickets:state.kitchenTickets.filter(x=>x.id!==k.id),completedKitchenTickets:[{...k,status:'Completed',completedAt:new Date().toISOString()},...state.completedKitchenTickets]})}
  return <Screen title="Kitchen Display"><div className="grid grid-cols-3 gap-4 p-5">{state.kitchenTickets.map(k=><div key={k.id} className={`rounded-2xl border p-4 shadow ${statusClass(k)}`}><div className="flex justify-between"><b>#{k.id}</b><span className="text-xs text-[#f4512c]">{fmt(k)}</span></div>{k.items.map(i=><div key={i.lineId} className="mt-3"><b>{i.qty} {i.name}</b><div className="ml-4 text-sm">{i.selectedModifier}</div></div>)}<div className="mt-4 grid grid-cols-3 gap-2"><button onClick={()=>update(k,'In Progress')} className="rounded bg-yellow-400 p-2 font-bold">In Progress</button><button onClick={()=>update(k,'Ready')} className="rounded bg-green-600 p-2 font-bold text-white">Ready</button><button onClick={()=>complete(k)} className="rounded bg-[#1b1512] p-2 font-bold text-white">Done</button></div></div>)}</div><div className="fixed bottom-0 left-0 right-0 flex items-center gap-4 bg-[#f4512c] px-6 py-4 text-white"><img src={LOGO} className="h-10 w-10 rounded-xl object-cover"/><span className="h-3 w-3 rounded-full bg-green-300"></span>Connected <b className="mx-auto">{state.kitchenTickets.length} Active Orders</b></div></Screen>
}

function Drawer({view,setView,close}){const nav=['Register','Orders','Kitchen','Inventory','Employees','Reports','Settings'];return <div onClick={close} className="fixed inset-0 z-[90] bg-black/40"><div onClick={e=>e.stopPropagation()} className="h-full w-80 bg-white p-5 shadow-2xl"><img src={LOGO} className="mb-5 h-32 w-full rounded-3xl object-cover"/>{nav.map(n=><button key={n} onClick={()=>{setView(n);close()}} className={`mb-2 block w-full rounded-2xl px-4 py-3 text-left font-bold ${view===n?'bg-[#f4512c] text-white':'hover:bg-orange-50'}`}>{n}</button>)}</div></div>}
function OrdersScreen({state,setCart,setView}){return <Screen title="Orders"><div className="p-5">{state.orders.map(o=><div key={o.id} className="mb-2 rounded-2xl bg-white p-4"><b>{o.id}</b><button onClick={()=>{setCart(o.items);setView('Register')}} className="ml-4 rounded bg-[#f4512c] px-3 py-1 text-white">Load</button></div>)}</div></Screen>}
function InventoryScreen({state,patch}){return <Screen title="Inventory"><div className="grid grid-cols-4 gap-4 p-5">{state.menu.map(i=><div key={i.id} className="rounded-2xl bg-white p-4 shadow"><div className="text-4xl">{i.image}</div><b>{i.name}</b><div>{money(i.price)}</div><div className="text-sm">Prep {i.prepMinutes}m</div></div>)}</div></Screen>}
function EmployeesScreen({state}){return <Screen title="Employees"><div className="grid grid-cols-3 gap-4 p-5">{state.employees.map(e=><div key={e.id} className="rounded-2xl bg-white p-5 shadow"><b>{e.name}</b><div>{e.role}</div><div>{money(e.sales)}</div></div>)}</div></Screen>}
function ReportsScreen({state}){return <Screen title="Reports"><div className="grid grid-cols-4 gap-4 p-5"><Stat label="Sales" value={money(state.payments.reduce((s,p)=>s+p.total,0))}/><Stat label="Orders" value={state.orders.length}/><Stat label="Kitchen" value={state.kitchenTickets.length}/><Stat label="Payments" value={state.payments.length}/></div></Screen>}
function SettingsScreen({state,patch}){const[s,setS]=useState(state.settings);return <Screen title="Settings"><div className="grid grid-cols-2 gap-5 p-5"><Card title="POS Settings"><Input label="Tax Rate" value={s.taxRate} onChange={v=>setS({...s,taxRate:v})}/><Input label="Red Alert Grace Minutes" value={s.redAlertGraceMinutes} onChange={v=>setS({...s,redAlertGraceMinutes:v})}/><button onClick={()=>patch({settings:s})} className="mt-4 rounded-xl bg-[#f4512c] px-5 py-3 font-bold text-white">Save Settings</button></Card><Card title="Kitchen Time Settings">{state.menu.slice(0,12).map(i=><div key={i.id} className="mb-2 flex justify-between rounded-xl border p-2"><span>{i.name}</span><input className="w-20 border text-right" defaultValue={i.prepMinutes}/></div>)}</Card></div></Screen>}

function ReceiptModal({payment,close,settings}){return <div className="fixed inset-0 z-[95] grid place-items-center bg-black/40"><div className="w-96 rounded-3xl bg-white p-6"><button onClick={close} className="float-right"><X/></button><img src={LOGO} className="mx-auto mb-4 h-24 w-24 rounded-3xl object-cover"/><h2 className="text-center text-xl font-black">{settings.restaurantName}</h2>{payment.items.map(i=><Line key={i.lineId} l={`${i.qty}x ${i.name}`} v={money(i.qty*i.price)}/>) }<hr className="my-3"/><Line l="Subtotal" v={money(payment.subtotal)}/><Line l="Tax" v={money(payment.tax)}/><Line l="Total Before Tip" v={money(payment.preTipTotal)} bold orange/><div className="mt-5">Tip: __________________</div><div className="mt-4">Total: ________________</div><button onClick={()=>window.print()} className="mt-5 w-full rounded-xl bg-[#f4512c] py-3 font-bold text-white">Print</button></div></div>}
function Screen({title,children}){return <div className="h-[calc(100vh-80px)] overflow-auto bg-[#fff4ed]"><div className="p-5"><h1 className="text-3xl font-black">{title}</h1></div>{children}</div>}
function Card({title,children}){return <div className="rounded-3xl bg-white p-5 shadow"><h2 className="mb-4 text-xl font-black">{title}</h2>{children}</div>}
function Input({label,value,onChange}){return <label className="block font-bold">{label}<input className="mt-1 w-full rounded-xl border p-3 font-normal" value={value} onChange={e=>onChange(e.target.value)}/></label>}
function Line({l,v,bold,orange}){return <div className={`flex justify-between py-1 ${bold?'font-black':''} ${orange?'text-xl text-[#f4512c]':''}`}><span>{l}</span><span>{v}</span></div>}
function Stat({label,value}){return <div className="rounded-3xl bg-white p-6 shadow"><div className="text-3xl font-black text-[#f4512c]">{value}</div><div>{label}</div></div>}
