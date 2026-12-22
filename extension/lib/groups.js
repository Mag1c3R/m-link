// Участники групп «Авто» для замера пинга.
import { hashString } from './parser.js';

// Ключ сервера: все параметры, кроме тега, независимо от порядка полей.
// По адресу и порту сравнивать нельзя: на одном адресе бывает несколько разных узлов.
function sortKeys(v) {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (!v || typeof v !== 'object') return v;
  return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]));
}
const outboundKey = ({ tag, ...rest }) => JSON.stringify(sortKeys(rest));

// Map: id группы -> её серверы в виде, пригодном для замера ({ id, outbound, server, port }).
// Если такой же сервер есть в списке отдельной строкой, берём этот узел, чтобы не мерить его дважды.
// Если нет (подписка отдаёт только группы), id строится из параметров сервера.
export function groupServers(nodes) {
  const groups = nodes.filter((n) => n.members);
  if (!groups.length) return new Map();
  const byKey = new Map();
  for (const n of nodes) if (n.outbound && !n.members) byKey.set(outboundKey(n.outbound), n);
  const server = (m) => {
    const key = outboundKey(m);
    if (!byKey.has(key)) byKey.set(key, { id: 'm-' + hashString(key), outbound: m, server: m.server, port: m.server_port });
    return byKey.get(key);
  };
  return new Map(groups.map((g) => [g.id, g.members.map(server)]));
}

// Пинг группы — пинг её самого быстрого сервера. -1, только когда проверены все серверы и не ответил ни один;
// undefined — пока неизвестно.
export function groupPing(ids, latency) {
  const all = ids.map((id) => latency[id]);
  const alive = all.filter((ms) => ms > 0);
  if (alive.length) return Math.min(...alive);
  return all.length && all.every((ms) => ms < 0) ? -1 : undefined;
}
