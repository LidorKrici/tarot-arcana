var t=new Map,s={on(e,o){return t.has(e)||t.set(e,new Set),t.get(e).add(o),()=>t.get(e)?.delete(o)},emit(e){t.get(e)?.forEach(o=>o())}};export{s as a};
