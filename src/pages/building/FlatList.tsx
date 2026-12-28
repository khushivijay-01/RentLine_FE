import { FormEvent } from 'react';
import AppIcon from '../../components/icons/AppIcon';
import { FlatView } from '../../types/building.interfaces';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const furnishingLabel = (furnishing: FlatView['furnishing']): string => ({
  UNFURNISHED: 'Unfurnished',
  SEMI_FURNISHED: 'Semi-furnished',
  FULLY_FURNISHED: 'Fully furnished',
}[furnishing]);

type FlatFilters = {
  search: string;
  createdFrom: string;
  createdTo: string;
  sort: string;
};

type FlatListProps = {
  flats: FlatView[];
  filters: FlatFilters;
  searchInput: string;
  createdFromInput: string;
  createdToInput: string;
  loading: boolean;
  busy: boolean;
  onSearchInputChange: (value: string) => void;
  onCreatedFromChange: (value: string) => void;
  onCreatedToChange: (value: string) => void;
  onSortChange: (sort: string) => void;
  onApplyFilters: (event: FormEvent) => void;
  onClearFilters: () => void;
  onEdit: (flat: FlatView) => void;
  onDelete: (flat: FlatView) => void;
};

const FlatList = ({
  flats,
  filters,
  searchInput,
  createdFromInput,
  createdToInput,
  loading,
  busy,
  onSearchInputChange,
  onCreatedFromChange,
  onCreatedToChange,
  onSortChange,
  onApplyFilters,
  onClearFilters,
  onEdit,
  onDelete,
}: FlatListProps): JSX.Element => {
  return (
    <section className="flat-list-section">
      <div className="flat-list-heading"><div className="dashboard-section-heading"><span className="section-icon"><AppIcon name="list" /></span><div><h2>Flats</h2><p className="subheader">{flats.length} {flats.length === 1 ? 'flat' : 'flats'} match your filters.</p></div></div>
        <label className="flat-sort">Sort by<select value={filters.sort} onChange={event => onSortChange(event.target.value)}><option value="number">Floor and flat number</option><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="rent-low">Rent: low to high</option><option value="rent-high">Rent: high to low</option></select></label>
      </div>
      <form className="flat-filters" onSubmit={onApplyFilters}>
        <label>Search floor or flat<input type="search" value={searchInput} onChange={event => onSearchInputChange(event.target.value)} placeholder="e.g. A-101" /></label>
        <label>Added from<input type="date" value={createdFromInput} onChange={event => onCreatedFromChange(event.target.value)} /></label>
        <label>Added to<input type="date" value={createdToInput} onChange={event => onCreatedToChange(event.target.value)} /></label>
        <button type="submit">Apply filters</button>
        <button type="button" className="secondary" onClick={onClearFilters}>Clear</button>
      </form>
      {loading ? <p className="page-status">Loading flats…</p> : flats.length === 0 ? <div className="empty-state"><h3>No flats found</h3><p>Add a flat or adjust your search and date filters.</p></div> :
        <div className="flat-card-grid">{flats.map(flat => <article className="flat-card" key={flat.id}>
          <div className="flat-card-top"><span className="flat-floor">Floor {flat.floor}</span><span className="flat-created">Added {new Date(flat.createdAt).toLocaleDateString()}</span></div>
          <h3>Flat {flat.number}</h3><p className="flat-rent">{currency.format(flat.monthlyRent)} <span>/ month</span></p>
          <p className="flat-furnishing">{furnishingLabel(flat.furnishing)}</p>
          {flat.description && <p className="flat-description">{flat.description}</p>}
          <p className="flat-modified">Updated {new Date(flat.modifiedAt).toLocaleDateString()}</p>
          <div className="flat-actions"><button type="button" className="secondary" disabled={busy} onClick={() => onEdit(flat)}>Edit</button><button type="button" className="danger-button" disabled={busy} onClick={() => onDelete(flat)}>Delete</button></div>
        </article>)}</div>}
    </section>
  );
};

export default FlatList;
