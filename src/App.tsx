import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Heart, MapPin, Search, PawPrint, Plus, ShieldCheck } from 'lucide-react';
import { animals, type AnimalStatus } from './data/animals';

const filters = ['Todos', 'Perdido', 'Encontrado', 'Adoção', 'Ajuda'] as const;

export default function App() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');
  const [records, setRecords] = useState(animals);
  const visible = useMemo(() => records.filter(a =>
    (filter === 'Todos' || a.status === filter) &&
    `${a.name} ${a.species} ${a.neighborhood}`.toLowerCase().includes(query.toLowerCase())
  ), [records, filter, query]);

 function submitRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const status = String(form.get('status')) as AnimalStatus;
    const species = String(form.get('species')) as 'Cão' | 'Gato';
    const next = {
      id: Date.now(), name: String(form.get('name')), species, status,
      neighborhood: String(form.get('neighborhood')),
      description: String(form.get('description')), emoji: species === 'Cão' ? '🐶' : '🐱'
    };
    setRecords(current => [next, ...current]);
    setShowForm(false);
    setNotice('Registro adicionado neste protótipo. Os dados não são enviados a um servidor.');
    event.currentTarget.reset();
  }

  return <main>
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><PawPrint /></span> AMPARA <b>PET</b></a><span className="top-note">Uma rede de cuidado e proteção</span></header>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">TECNOLOGIA COM PROPÓSITO</span>
        <h1>Todo animal merece<br/><em>cuidado e proteção.</em></h1>
        <p>Conectamos pessoas para ajudar animais perdidos, encontrados ou que precisam de um novo lar.</p>
        <button className="primary" onClick={() => setShowForm(true)}><Plus size={18}/> Cadastrar ocorrência</button>
      </div>
      <div className="hero-art" aria-label="Ilustração de animais"><span>🐶</span><span>🐱</span><div className="heart"><Heart fill="currentColor"/></div></div>
    </section>
    <section className="stats">
      <div><strong>{records.length}</strong><span>registros demonstrativos</span></div>
      <div><strong>01</strong><span>cidade inicial: Teresina–PI</span></div>
      <div><strong>100%</strong><span>propósito colaborativo</span></div>
    </section>
    <section className="content">
      <div className="section-heading"><div><span className="eyebrow">REDE DE APOIO</span><h2>Encontre uma forma de ajudar</h2></div><button className="outline" onClick={() => setShowForm(true)}><Plus size={16}/> Novo registro</button></div>
      <div className="toolbar"><div className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nome, espécie ou bairro"/></div><div className="filters">{filters.map(f => <button key={f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
      {notice && <p className="notice" role="status">{notice}</p>}
      <div className="cards">{visible.map(a => <article className="animal-card" key={a.id}><div className="animal-visual"><span>{a.emoji}</span><label className={`tag ${a.status.toLowerCase()}`}>{a.status}</label></div><div className="animal-info"><div className="animal-title"><h3>{a.name}</h3><span>{a.species}</span></div><p>{a.description}</p><div className="location"><MapPin size={15}/>{a.neighborhood}, Teresina–PI</div></div></article>)}</div>
      {visible.length === 0 && <div className="empty">Nenhum registro encontrado para essa busca.</div>}
    </section>
    <section className="safety"><ShieldCheck/><div><strong>Colaboração com responsabilidade</strong><p>Este protótipo utiliza dados fictícios para demonstração. Em uma versão pública, registros deverão passar por moderação. Evite divulgar endereços residenciais ou dados pessoais.</p></div></section>
    <footer><span>🐾 AMPARA PET</span><span>Projeto acadêmico • Teresina–PI</span></footer>
    {showForm && <div className="modal-backdrop" role="presentation" onMouseDown={e => {if(e.target===e.currentTarget)setShowForm(false)}}><form className="modal" onSubmit={submitRecord}><button type="button" className="close" onClick={() => setShowForm(false)}>×</button><span className="eyebrow">PARTICIPE DA REDE</span><h2>Novo registro</h2><label>Nome ou identificação<input name="name" required placeholder="Ex.: Amiguinho"/></label><div className="form-row"><label>Espécie<select name="species"><option>Cão</option><option>Gato</option></select></label><label>Situação<select name="status"><option>Perdido</option><option>Encontrado</option><option>Adoção</option><option>Ajuda</option></select></label></div><label>Bairro ou região<input name="neighborhood" required placeholder="Ex.: Ininga"/></label><label>Descrição<textarea name="description" required rows={3} placeholder="Descreva o animal ou a situação"/></label><button className="primary" type="submit">Adicionar ao protótipo</button><small>Não informe telefone, endereço residencial ou outros dados pessoais.</small></form></div>}
  </main>;
}

