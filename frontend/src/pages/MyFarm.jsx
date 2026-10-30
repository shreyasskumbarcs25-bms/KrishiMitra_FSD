import { Warehouse, MapPin, Ruler, Sprout } from 'lucide-react';

export default function MyFarm() {
  return (
    <main className="page farm-page" aria-label="My Farm">
      <h1>My Farm</h1>
      <section className="farm-overview" aria-label="Farm overview">
        <article className="farm-card">
          <Warehouse size={28} />
          <h3>Green Valley Farm</h3>
          <p><MapPin size={14} /> Pune district, Maharashtra</p>
          <p><Ruler size={14} /> 12 acres</p>
          <p><Sprout size={14} /> Main crops: Tomato, Rice, Wheat</p>
        </article>
        <article className="farm-card">
          <h3>Field A — North</h3>
          <p>3 acres · Tomato · Active</p>
        </article>
        <article className="farm-card">
          <h3>Field B — South</h3>
          <p>5 acres · Rice · Active</p>
        </article>
        <article className="farm-card">
          <h3>Field C — East</h3>
          <p>4 acres · Wheat · Preparing</p>
        </article>
      </section>
      <section className="farm-note" aria-label="Note">
        <p>This is demonstration farm data. Real data will come from the backend when integrated.</p>
      </section>
    </main>
  );
}
