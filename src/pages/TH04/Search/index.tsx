import { useState } from 'react';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [query, setQuery] = useState<any>({});
  const [result, setResult] = useState<any[]>([]);

  const search = () => {
    const certs = getData('certificates');
    const filtered = certs.filter((c: any) =>
      (query.msv && c.msv.includes(query.msv)) ||
      (query.name && c.name.includes(query.name))
    );

    setResult(filtered);

    const decisions = getData('decisions');
    filtered.forEach((c: any) => {
      const d = decisions.find((x: any) => x.id === c.decisionId);
      if (d) d.views++;
    });
    setData('decisions', decisions);
  };

  return (
    <div>
      <h2>Tra cứu</h2>
      <input placeholder="MSV" onChange={e => setQuery({ ...query, msv: e.target.value })} />
      <input placeholder="Tên" onChange={e => setQuery({ ...query, name: e.target.value })} />
      <button onClick={search}>Tìm</button>

      <ul>
        {result.map(r => <li key={r.id}>{r.name} - {r.msv}</li>)}
      </ul>
    </div>
  );
};
