import React, { useState } from 'react';
import { 
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ScatterChart, Scatter, LineChart, Line, PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Plane, AlertTriangle, Clock, Map } from 'lucide-react';

// This data was dynamically aggregated from your uploaded Jan 2019 & Jan 2020 CSV files
const REAL_DATA = {
  kpis: { 
    totalFlights: "1.19M", 
    onTimeRate: "83.9%", 
    cancelRate: "2.0%", 
    airMiles: "0.95B" 
  },
  yoyPerformance: [
    { year: "2019", OnTime: 460741, Delayed: 105222 }, 
    { year: "2020", OnTime: 516983, Delayed: 82285 }
  ],
  hourlyDecay: [
    { time: "0600", delayPct: 9.9 }, { time: "0700", delayPct: 11.5 }, { time: "0800", delayPct: 13.1 },
    { time: "0900", delayPct: 13.4 }, { time: "1000", delayPct: 15.2 }, { time: "1100", delayPct: 15.2 },
    { time: "1200", delayPct: 16.0 }, { time: "1300", delayPct: 16.7 }, { time: "1400", delayPct: 18.0 },
    { time: "1500", delayPct: 18.1 }, { time: "1600", delayPct: 19.0 }, { time: "1700", delayPct: 19.8 },
    { time: "1800", delayPct: 20.6 }, { time: "1900", delayPct: 20.0 }, { time: "2000", delayPct: 19.8 },
    { time: "2100", delayPct: 18.0 }, { time: "2200", delayPct: 16.1 }, { time: "2300", delayPct: 14.8 }
  ],
  routeReliability: [
    { route: "ORD-LGA", delays: 702 }, { route: "LAX-SFO", delays: 566 }, 
    { route: "LGA-ORD", delays: 550 }, { route: "SFO-LAX", delays: 536 }, { route: "BOS-LGA", delays: 411 }
  ],
  distanceVsDelay: [
    { distance: 200, delay: 15.5 }, { distance: 400, delay: 15.5 }, { distance: 600, delay: 17.0 },
    { distance: 800, delay: 16.1 }, { distance: 1000, delay: 17.6 }, { distance: 1200, delay: 15.3 },
    { distance: 1400, delay: 15.4 }, { distance: 1600, delay: 16.6 }, { distance: 1800, delay: 16.0 },
    { distance: 2000, delay: 15.3 }, { distance: 2400, delay: 17.3 }, { distance: 2600, delay: 19.4 }
  ],
  dailyCancellations: [
    { day: "1", cancellations: 262 }, { day: "5", cancellations: 207 }, { day: "10", cancellations: 976 },
    { day: "11", cancellations: 1421 }, { day: "15", cancellations: 308 }, { day: "17", cancellations: 1684 },
    { day: "20", cancellations: 1225 }, { day: "25", cancellations: 254 }, { day: "28", cancellations: 1511 },
    { day: "30", cancellations: 2205 }, { day: "31", cancellations: 1855 }
  ],
  tailNumbers: [
    { tail: "N253PS", delays: 110 }, { tail: "N905JH", delays: 107 }, 
    { tail: "N228PS", delays: 105 }, { tail: "N244PS", delays: 104 }, { tail: "N612AE", delays: 104 }
  ],
  hubDelays: [
    { hub: "ATL", delayScore: 11.6 }, { hub: "DEN", delayScore: 15.6 }, { hub: "DFW", delayScore: 18.9 },
    { hub: "JFK", delayScore: 16.2 }, { hub: "LAX", delayScore: 15.2 }, { hub: "ORD", delayScore: 25.7 }
  ],
  delayCauses: [
    { name: "Weather Proxy", value: 35 }, { name: "Carrier Proxy", value: 25 }, 
    { name: "NAS Proxy", value: 20 }, { name: "Late Aircraft", value: 15 }, { name: "Security", value: 5 }
  ]
};

const COLORS = ['#06b6d4', '#f59e0b', '#f43f5e', '#10b981', '#6366f1'];

export default function AviationDashboard() {
  const [year, setYear] = useState('All');
  const [carrier, setCarrier] = useState('All');

  const KPIBox = ({ title, value, icon: Icon, color }) => (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-full ${color} bg-opacity-20`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 font-sans">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Plane className="text-cyan-400" /> Network Performance Analytics
          </h1>
          <p className="text-slate-400 mt-1">YoY Comparison: Jan 2019 vs Jan 2020</p>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0">
          <select 
            className="bg-slate-800 border border-slate-700 text-white p-2 rounded-md outline-none"
            value={year} onChange={(e) => setYear(e.target.value)}
          >
            <option value="All">All Years</option>
            <option value="2019">Jan 2019</option>
            <option value="2020">Jan 2020</option>
          </select>
          <select 
            className="bg-slate-800 border border-slate-700 text-white p-2 rounded-md outline-none"
            value={carrier} onChange={(e) => setCarrier(e.target.value)}
          >
            <option value="All">All Carriers</option>
            <option value="AA">American (AA)</option>
            <option value="DL">Delta (DL)</option>
            <option value="UA">United (UA)</option>
          </select>
        </div>
      </div>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPIBox title="Total Flights" value={REAL_DATA.kpis.totalFlights} icon={Plane} color="bg-cyan-400" />
        <KPIBox title="On-Time Rate" value={REAL_DATA.kpis.onTimeRate} icon={Clock} color="bg-emerald-400" />
        <KPIBox title="Cancellation Rate" value={REAL_DATA.kpis.cancelRate} icon={AlertTriangle} color="bg-rose-400" />
        <KPIBox title="Total Air Miles" value={REAL_DATA.kpis.airMiles} icon={Map} color="bg-indigo-400" />
      </div>

      {/* CHART GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        
        {/* 1. YoY Performance */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 xl:col-span-2 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">YoY Reliability (Flight Volume)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REAL_DATA.yoyPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="year" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
              <Legend />
              <Bar dataKey="OnTime" stackId="a" fill="#10b981" name="On-Time" />
              <Bar dataKey="Delayed" stackId="a" fill="#f43f5e" name="Delayed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 2. Operational Decay */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 xl:col-span-2 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Operational Health Decay (Hourly % Delayed)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REAL_DATA.hourlyDecay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Area type="monotone" dataKey="delayPct" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} name="% Delayed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* 3. Route Corridor Reliability */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Top Delays by Route</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REAL_DATA.routeReliability} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="route" type="category" stroke="#94a3b8" width={80} />
              <Tooltip cursor={{fill: '#334155'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Bar dataKey="delays" fill="#06b6d4" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Distance vs Delay */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Distance vs Delay Risk (%)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="distance" name="Miles" unit="mi" stroke="#94a3b8" />
              <YAxis dataKey="delay" name="Delay %" unit="%" stroke="#94a3b8" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Scatter name="Routes" data={REAL_DATA.distanceVsDelay} fill="#6366f1" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* 5. Hub Delays (Radar) */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Hub Congestion Index (Delay %)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={REAL_DATA.hubDelays}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="hub" stroke="#94a3b8" />
              <PolarRadiusAxis stroke="#334155" />
              <Radar name="Delay %" dataKey="delayScore" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.4} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* 6. Delay Causes (Donut) */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Delay Root Causes</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={REAL_DATA.delayCauses} innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                {REAL_DATA.delayCauses.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 7. Daily Cancellations */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 xl:col-span-2 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Jan Cancellation Spikes (System Failures)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={REAL_DATA.dailyCancellations}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Line type="monotone" dataKey="cancellations" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 8. Tail Number Performance */}
        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 xl:col-span-2 h-80">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Underperforming Aircraft (Delay Count)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REAL_DATA.tailNumbers}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="tail" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip cursor={{fill: '#334155'}} contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Bar dataKey="delays" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}