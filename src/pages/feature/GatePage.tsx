import { useCallback, useEffect, useMemo, useState } from 'react';
import { getGateEntries } from '../../api/gateApi';
import AppIcon from '../../components/icons/AppIcon';
import { GATE_DIRECTION_IN, GATE_DIRECTION_OUT, GATE_KIND_GUEST, GATE_KIND_WORKER } from '../../constants/workflow';
import { GateEntry } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { formatGateTime } from '../../utils/gateTime';

const GatePage = (): JSX.Element => {
  const [entries, setEntries] = useState<GateEntry[]>([]);
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState('');
  const [directionFilter, setDirectionFilter] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const { data } = await getGateEntries();
      setEntries(data.entries);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Gate entries could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return entries.filter(item => {
      const matchesSearch = !query
        || item.personName.toLowerCase().includes(query)
        || item.flatNumber.toLowerCase().includes(query);
      const matchesKind = !kindFilter || item.kind === kindFilter;
      const matchesDirection = !directionFilter || item.direction === directionFilter;
      return matchesSearch && matchesKind && matchesDirection;
    });
  }, [entries, search, kindFilter, directionFilter]);

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="approvals" size={25} /></span>
        <div>
          <p className="eyebrow">BUILDING GATE</p>
          <h1>Gate</h1>
          <p className="subheader">See who entered or left. Check in and check out approved guests and workers on Approved visitors. Amounts stay hidden.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application">
        <form className="list-filters" onSubmit={event => event.preventDefault()}>
          <label>Search
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Name or flat" />
          </label>
          <label>Kind
            <select value={kindFilter} onChange={event => setKindFilter(event.target.value)}>
              <option value="">All kinds</option>
              <option value={GATE_KIND_GUEST}>GUEST</option>
              <option value={GATE_KIND_WORKER}>WORKER</option>
            </select>
          </label>
          <label>Direction
            <select value={directionFilter} onChange={event => setDirectionFilter(event.target.value)}>
              <option value="">All directions</option>
              <option value={GATE_DIRECTION_IN}>IN</option>
              <option value={GATE_DIRECTION_OUT}>OUT</option>
            </select>
          </label>
          <button type="button" className="secondary" onClick={() => { setSearch(''); setKindFilter(''); setDirectionFilter(''); }}>Clear filters</button>
        </form>
      </section>
      <section className="card occupancy-list">
        {visible.length === 0 ? <p className="empty-state">No gate entries match this search.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Gate entries">
              <thead><tr><th>Person</th><th>Flat</th><th>Kind</th><th>Direction</th><th>Time</th></tr></thead>
              <tbody>{visible.map(item => <tr key={item.id}>
                <td>{item.personName}</td>
                <td>{item.flatNumber}</td>
                <td>{item.kind}</td>
                <td>{item.direction}</td>
                <td>{formatGateTime(item.enteredAt)}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
    </section>
  );
};

export default GatePage;
