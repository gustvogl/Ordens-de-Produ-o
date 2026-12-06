import React, { useEffect, useMemo, useState } from 'react';
import { X, Check, Pencil, Factory, Clock3, GitBranch, UserRound, RefreshCw } from 'lucide-react';

const API = 'http://localhost:3001/api';
const statuses = ['A Fazer', 'Em andamento', 'Em revisão', 'Concluído'];
const fallback = [
 {id:1,code:'OP-001',title:'Produção de cabos de energia',product:'Cabo de cobre 10 mm²',planned_quantity:1200,produced_quantity:350,status:'Em andamento',responsible:'Gustavo Luís Ferreira Silva',actual_hours:4.5,git_evidence:''},
 {id:2,code:'OP-002',title:'Inspeção de lote industrial',product:'Cabo flexível 2,5 mm²',planned_quantity:800,produced_quantity:0,status:'A Fazer',responsible:'Mariana Costa',actual_hours:0,git_evidence:''},
 {id:3,code:'OP-003',title:'Finalização de lote',product:'Cabo de potência 16 mm²',planned_quantity:500,produced_quantity:500,status:'Concluído',responsible:'Rafael Santos',actual_hours:7,git_evidence:''}
];
const people = ['Gustavo Luís Ferreira Silva','Mariana Costa','Rafael Santos','Não atribuído'];

export default function App() {
 const [orders,setOrders] = useState(fallback);
 const [selected,setSelected] = useState(fallback[0]);
 const [open,setOpen] = useState(false);
 const [form,setForm] = useState({status:'A Fazer',gitEvidence:'',responsible:people[0],actualHours:'0'});
 const [message,setMessage] = useState('');
 const [loading,setLoading] = useState(false);
 const [apiOnline,setApiOnline] = useState(false);

 async function load() {
  try { const r=await fetch(`${API}/orders`); if(!r.ok) throw new Error(); const data=await r.json(); setOrders(data); setApiOnline(true); }
  catch { setApiOnline(false); }
 }
 useEffect(()=>{load();},[]);
 const grouped = useMemo(()=>Object.fromEntries(statuses.map(s=>[s,orders.filter(o=>o.status===s)])),[orders]);
 function edit(order) {
  setSelected(order);
  setForm({status:order.status,gitEvidence:order.git_evidence||'',responsible:order.responsible||people[0],actualHours:String(order.actual_hours??0)});
  setMessage(''); setOpen(true);
 }
 async function save(e) {
  e.preventDefault(); setMessage('');
  const hours=Number(form.actualHours);
  if(!form.responsible.trim() || !Number.isFinite(hours) || hours<0) {setMessage('Confira o responsável e as horas informadas.');return;}
  setLoading(true);
  const payload={status:form.status,gitEvidence:form.gitEvidence,responsible:form.responsible,actualHours:hours};
  try {
   const r=await fetch(`${API}/orders/${selected.id}/status`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   if(!r.ok) {const data=await r.json();throw new Error(data.message||'Falha ao salvar.');}
   const updated=await r.json(); setOrders(prev=>prev.map(o=>o.id===updated.id?updated:o)); setApiOnline(true); setOpen(false);
  } catch(err) {
   if(apiOnline) setMessage(err.message);
   else {const updated={...selected,status:payload.status,git_evidence:payload.gitEvidence,responsible:payload.responsible,actual_hours:payload.actualHours};setOrders(prev=>prev.map(o=>o.id===updated.id?updated:o));setOpen(false);setMessage('');}
  } finally {setLoading(false);}
 }
 return <div className="app">
  <header><div className="brand"><div className="logo"><Factory size={20}/></div><div><strong>INDUSTRIAL CONTROL TOWER</strong><small>Monitoramento de produção</small></div></div><div className={`connection ${apiOnline?'online':''}`}><span/> {apiOnline?'API conectada':'Modo demonstração'}</div></header>
  <main>
   <div className="page-title"><div><p className="eyebrow">OPERAÇÕES / PRODUÇÃO</p><h1>Ordens de Produção</h1><p className="subtitle">Acompanhe e atualize o andamento das ordens industriais.</p></div><button className="refresh" onClick={load}><RefreshCw size={16}/> Atualizar quadro</button></div>
   <div className="stats"><div><span>Ordens cadastradas</span><b>{orders.length}</b></div><div><span>Em andamento</span><b>{grouped['Em andamento'].length}</b></div><div><span>A fazer</span><b>{grouped['A Fazer'].length}</b></div><div><span>Concluídas</span><b>{grouped['Concluído'].length}</b></div></div>
   <section className="kanban">{statuses.map((status,i)=><div className="column" key={status}><div className="column-head"><div><span className={`dot d${i}`}/><strong>{status}</strong></div><span className="count">{grouped[status].length}</span></div>
    {grouped[status].map(order=><article className="order" key={order.id}><div className="order-top"><span className="code">{order.code}</span><button className="edit" title="Atualizar ordem" onClick={()=>edit(order)}><Pencil size={15}/></button></div><h3>{order.title}</h3><p className="product">{order.product}</p><div className="progress-label"><span>Produção</span><b>{order.planned_quantity?Math.round(order.produced_quantity/order.planned_quantity*100):0}%</b></div><div className="progress"><span style={{width:`${order.planned_quantity?Math.min(100,order.produced_quantity/order.planned_quantity*100):0}%`}}/></div><div className="order-meta"><span><UserRound size={13}/>{order.responsible}</span><span><Clock3 size={13}/>{Number(order.actual_hours||0).toFixed(1)} h</span></div><button className="update-link" onClick={()=>edit(order)}>Atualizar status <span>→</span></button></article>)}
    {grouped[status].length===0&&<div className="empty">Nenhuma ordem nesta etapa.</div>}
   </div>)}</section>
   <p className="footnote">Dados fictícios para demonstração acadêmica • Industrial Control Tower</p>
  </main>
  {open&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="modal"><div className="modal-head"><div><span className="tag">#{selected.code}</span><h2>Atualizar Status da Ordem</h2><p>{selected.title}</p></div><button className="close" onClick={()=>setOpen(false)}><X/></button></div>
   <form onSubmit={save}><label>STATUS NO QUADRO KANBAN <i>*</i><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
    <label>HASH DO COMMIT OU LINK DO PULL REQUEST (EVIDÊNCIA GIT)<div className="input-icon"><GitBranch size={16}/><input value={form.gitEvidence} maxLength="500" onChange={e=>setForm({...form,gitEvidence:e.target.value})} placeholder="Ex: git-commit-8f4b21 ou https://github.com/.../pull/12"/></div><small className="hint">Anexar commits garante rastreabilidade na nota coletiva.</small></label>
    <div className="two"><label>RESPONSÁVEL<select value={form.responsible} onChange={e=>setForm({...form,responsible:e.target.value})}>{people.map(p=><option key={p}>{p}</option>)}</select></label><label>HORAS REAIS GASTAS<input type="number" min="0" step="0.1" value={form.actualHours} onChange={e=>setForm({...form,actualHours:e.target.value})} required/></label></div>
    {message&&<p className="error">{message}</p>}
    <div className="actions"><button type="button" className="cancel" onClick={()=>setOpen(false)}>Fechar</button><button className="primary" disabled={loading}>{loading?'Salvando...':<><Check size={17}/> Atualizar Tarefa</>}</button></div>
   </form>
  </section></div>}
 </div>;
}
