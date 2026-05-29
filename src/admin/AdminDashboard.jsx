// import { Link, Outlet } from "react-router-dom";
// import "../styling/admin/adminDash.css";

// export default function AdminDashboard() {
//   return (
//     <div className="admin-container">
//       <aside className="admin-sidebar">
//         <h2>Admin Panel</h2>
//         <Link to="/admin">Products</Link>
//         <Link to="/admin/add-product">Add Product</Link>
//       </aside>

//       <main className="admin-content">
//         <Outlet />
//       </main>
//     </div>
//   );
// }




//import "../styling/admin/adminDash.css";

//export default function AdminDashboard() {
 // return (
   // <div className="dashboard-container">
    //  <h2 className="dashboard-heading">Dashboard Overview</h2>

     // <div className="dashboard-cards">
      //  <div className="dash-card">
       //   <span>Total Products</span>
      //    <h3>24</h3>
       // </div>

       // <div className="dash-card">
         // <span>Total Orders</span>
        //  <h3>12</h3>
       // </div>

       // <div className="dash-card">
        //  <span>Total Users</span>
        //  <h3>8</h3>
       // </div>

       // <div className="dash-card">
       //   <span>Total Revenue</span>
       //   <h3>₹45,000</h3>
       // </div>
      //</div>

      //<div className="dashboard-bottom">
      //  <div className="dashboard-box">
        //  <h4>Recent Orders</h4>
        //  <p>#1001 - ₹2500</p>
        //  <p>#1002 - ₹1800</p>
        //  <p>#1003 - ₹3200</p>
       // </div>

      //  <div className="dashboard-box">
         // <h4>Top Selling Products</h4>
         // <p>Royal Oud</p>
         // <p>Midnight Musk</p>
         // <p>Golden Essence</p>
       // </div>
     // </div>
    //</div>
 // );
import { useState } from "react";
import "../styling/admin/adminDash.css";

const monthlyData = [
  { month: "Oct", revenue: 28000 },
  { month: "Nov", revenue: 32000 },
  { month: "Dec", revenue: 41000 },
  { month: "Jan", revenue: 35000 },
  { month: "Feb", revenue: 38000 },
  { month: "Mar", revenue: 45000 },
];

const recentOrders = [
  { id: "#1001", customer: "Priya S.", amount: "₹2,500", status: "Delivered" },
  { id: "#1002", customer: "Rahul M.", amount: "₹1,800", status: "Pending" },
  { id: "#1003", customer: "Sneha K.", amount: "₹3,200", status: "Processing" },
  { id: "#1004", customer: "Arjun P.", amount: "₹4,100", status: "Delivered" },
];

const topProducts = [
  { name: "Royal Oud", sales: 90, revenue: "₹18k" },
  { name: "Midnight Musk", sales: 70, revenue: "₹14k" },
  { name: "Golden Essence", sales: 55, revenue: "₹11k" },
  { name: "Bleu Chanel", sales: 40, revenue: "₹8k" },
];

const statusClass = {
  Delivered: "badge-delivered",
  Pending: "badge-pending",
  Processing: "badge-processing",
};

const rankColors = ["#C9A96E", "#7aabf5", "#5cb87a", "#e05252"];

export default function AdminDashboard() {
  const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue));

  const total = 12;
  const delivered = 5;
  const processing = 4;
  const pending = 3;
  const circumference = 2 * Math.PI * 38;

  const deliveredDash = (delivered / total) * circumference;
  const processingDash = (processing / total) * circumference;
  const pendingDash = (pending / total) * circumference;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-heading">Dashboard Overview</h2>
          <p className="dashboard-sub">
            Welcome back, <span className="sub-admin">Admin</span>
          </p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-cards">
        <div className="dash-card gold">
          <div className="card-icon">₹</div>
          <span className="card-label">Total Revenue</span>
          <h3 className="card-value">₹45,000</h3>
          <p className="trend up">▲ ₹5k this week</p>
        </div>
        <div className="dash-card green">
          <div className="card-icon">📦</div>
          <span className="card-label">Total Orders</span>
          <h3 className="card-value">12</h3>
          <p className="trend up">▲ 3 new today</p>
        </div>
        <div className="dash-card blue">
          <div className="card-icon">🧴</div>
          <span className="card-label">Total Products</span>
          <h3 className="card-value">24</h3>
          <p className="trend up">▲ 4 this month</p>
        </div>
        <div className="dash-card red">
          <div className="card-icon">👤</div>
          <span className="card-label">Total Users</span>
          <h3 className="card-value">8</h3>
          <p className="trend up">▲ 2 new users</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="dashboard-charts">
        {/* Bar Chart */}
        <div className="dashboard-box">
          <div className="box-header">
            <h4>Monthly Revenue</h4>
            <span className="box-action">View Report →</span>
          </div>
          <div className="bar-chart">
            {monthlyData.map((d, i) => {
              const heightPct = Math.round((d.revenue / maxRevenue) * 140);
              const isLast = i === monthlyData.length - 1;
              return (
                <div className="bar-wrap" key={d.month}>
                  <span className="bar-val">₹{Math.round(d.revenue / 1000)}k</span>
                  <div
                    className={`bar ${isLast ? "bar-active" : ""}`}
                    style={{ height: `${heightPct}px` }}
                  />
                  <span className="bar-label">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Donut Chart */}
        <div className="dashboard-box">
          <div className="box-header">
            <h4>Order Status</h4>
            <span className="box-action">View All →</span>
          </div>
          <div className="donut-wrap">
            <svg width="140" height="140" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#1e1e1e" strokeWidth="13" />
              <circle
                cx="50" cy="50" r="38" fill="none"
                stroke="#C9A96E" strokeWidth="13"
                strokeDasharray={`${deliveredDash} ${circumference}`}
                strokeDashoffset={circumference * 0.25}
                strokeLinecap="round"
              />
              <circle
                cx="50" cy="50" r="38" fill="none"
                stroke="#5B8DEF" strokeWidth="13"
                strokeDasharray={`${processingDash} ${circumference}`}
                strokeDashoffset={circumference * 0.25 - deliveredDash}
                strokeLinecap="round"
              />
              <circle
                cx="50" cy="50" r="38" fill="none"
                stroke="#E05C5C" strokeWidth="13"
                strokeDasharray={`${pendingDash} ${circumference}`}
                strokeDashoffset={circumference * 0.25 - deliveredDash - processingDash}
                strokeLinecap="round"
              />
              <text x="50" y="47" textAnchor="middle" fontSize="14" fontWeight="600" fill="#E8E4DC">
                {total}
              </text>
              <text x="50" y="60" textAnchor="middle" fontSize="7" fill="#7A7570">
                orders
              </text>
            </svg>
            <div className="donut-legend">
              <div className="leg-item">
                <span className="dot dot-gold" />
                Delivered <strong>({delivered})</strong>
              </div>
              <div className="leg-item">
                <span className="dot dot-blue" />
                Processing <strong>({processing})</strong>
              </div>
              <div className="leg-item">
                <span className="dot dot-red" />
                Pending <strong>({pending})</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="dashboard-bottom">
        {/* Recent Orders */}
        <div className="dashboard-box">
          <div className="box-header">
            <h4>Recent Orders</h4>
            <span className="box-action">All Orders →</span>
          </div>
          <table className="order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="order-id">{o.id}</td>
                  <td>{o.customer}</td>
                  <td className="order-amount">{o.amount}</td>
                  <td>
                    <span className={`badge ${statusClass[o.status]}`}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Products */}
        <div className="dashboard-box">
          <div className="box-header">
            <h4>Top Selling Products</h4>
            <span className="box-action">All Products →</span>
          </div>
          <div className="prod-list">
            {topProducts.map((p, i) => (
              <div className="prod-row" key={p.name}>
                <span className="prod-rank" style={{ color: rankColors[i] }}>
                  {i + 1}
                </span>
                <span className="prod-name">{p.name}</span>
                <div className="prod-bar-wrap">
                  <div
                    className="prod-bar"
                    style={{ width: `${p.sales}%`, background: rankColors[i] }}
                  />
                </div>
                <span className="prod-rev">{p.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}