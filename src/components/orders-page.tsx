import { Icon } from './icons';

export default function OrdersPage() {
  return (
    <section className="orders-page" id="orders" aria-labelledby="orders-title">
      <div className="orders-inner">
        <div className="orders-banner">
          <p className="orders-eyebrow">LIVE COLD-CHAIN DISPATCH</p>
          <h1 id="orders-title">Track Seafood Order</h1>
          <p className="orders-subtitle">
            Real-time status updates from harbour temperature sensors &amp; delivery riders.
          </p>
        </div>

        <div className="orders-empty-card">
          <span className="orders-empty-icon">
            <Icon name="truck" />
          </span>
          <h2>No Active Orders</h2>
          <p>Place an order to view live harbour tracking.</p>
        </div>
      </div>
    </section>
  );
}
