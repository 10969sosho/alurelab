import { ArrowDownRight, ArrowUpRight, Bell, Box, LayoutDashboard, MoreHorizontal, Search, ShoppingBag, Users } from "lucide-react";

const bars = [35, 55, 42, 78, 63, 91, 74, 102, 82, 118, 96, 132];

export function Dashboard({ compact = false }: { compact?: boolean }) {
  return <div className={`dashboard ${compact ? "dashboard-compact" : ""}`}>
    <aside><div className="dash-logo">A</div>{[LayoutDashboard, ShoppingBag, Box, Users].map((Icon, i) => <div className={`dash-nav ${i === 0 ? "active" : ""}`} key={i}><Icon size={15} /></div>)}</aside>
    <div className="dash-main">
      <header><div><small>Overview</small><strong>Good morning, Alya</strong></div><div className="dash-tools"><Search size={14} /><Bell size={14} /><div className="avatar">AR</div></div></header>
      <div className="metrics">
        <div><small>Total revenue</small><strong>Rp 84.2M</strong><em><ArrowUpRight size={11}/> 18.4%</em></div>
        <div><small>Orders</small><strong>1,429</strong><em><ArrowUpRight size={11}/> 12.1%</em></div>
        <div><small>Customers</small><strong>8,240</strong><em className="orange"><ArrowDownRight size={11}/> 2.3%</em></div>
      </div>
      <div className="dash-grid">
        <div className="chart-card"><div className="card-label"><span>Revenue growth</span><MoreHorizontal size={14}/></div><div className="bars">{bars.map((h, i) => <i key={i} style={{ height: `${h * .62}px` }} />)}</div><div className="months"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div></div>
        <div className="donut-card"><div className="card-label"><span>Sales target</span><MoreHorizontal size={14}/></div><div className="donut"><strong>78%</strong></div><small>Rp 65.4M of Rp 84M</small></div>
      </div>
      {!compact && <div className="orders"><div className="card-label"><span>Recent orders</span><b>View all</b></div>{[["#AL-20241","Nadia Putri","Rp 840.000"],["#AL-20240","Raka Studio","Rp 1.250.000"],["#AL-20239","Maya Home","Rp 470.000"]].map((x) => <div className="order" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong><span>{x[2]}</span><em>Paid</em></div>)}</div>}
    </div>
  </div>;
}
