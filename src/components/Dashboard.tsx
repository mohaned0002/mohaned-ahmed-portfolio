import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Activity, Thermometer, Battery, Zap } from "lucide-react";

interface SensorPoint {
  time: string;
  vibration: number;
  temperature: number;
  battery: number;
  impact: number;
}

function generateData(points = 30): SensorPoint[] {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => ({
    time: new Date(now - (points - i) * 2000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
    vibration: +(2.5 + Math.sin(i * 0.3) * 1.2 + Math.random() * 0.8).toFixed(2),
    temperature: +(42 + Math.cos(i * 0.2) * 8 + Math.random() * 3).toFixed(1),
    battery: +Math.max(60, 98 - i * 0.4 + Math.random() * 2).toFixed(1),
    impact: +(Math.random() * 0.5 + (i % 7 === 0 ? 3 + Math.random() * 2 : 0)).toFixed(2),
  }));
}

function getStatus(metric: string, value: number): "normal" | "warning" | "critical" {
  if (metric === "vibration") return value > 4 ? "critical" : value > 3 ? "warning" : "normal";
  if (metric === "temperature") return value > 55 ? "critical" : value > 48 ? "warning" : "normal";
  if (metric === "battery") return value < 65 ? "critical" : value < 75 ? "warning" : "normal";
  if (metric === "impact") return value > 2 ? "critical" : value > 0.5 ? "warning" : "normal";
  return "normal";
}

const statusColors = {
  normal: "#22c55e",
  warning: "#f59e0b",
  critical: "#ef4444",
};

function MetricCard({
  label,
  value,
  unit,
  status,
  icon: Icon,
}: {
  label: string;
  value: number;
  unit: string;
  status: "normal" | "warning" | "critical";
  icon: typeof Activity;
}) {
  return (
    <div className="bg-dark-800/60 backdrop-blur-xl border border-primary/10 rounded-2xl p-5 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
        style={{ background: statusColors[status] }}
      />
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          {label}
        </span>
        <Icon size={18} className="text-slate-500" />
      </div>
      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-3xl font-mono font-bold text-slate-100">{value}</span>
        <span className="text-sm text-slate-500">{unit}</span>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full"
          style={{
            background: statusColors[status],
            boxShadow: `0 0 8px ${statusColors[status]}`,
            animation: status !== "normal" ? "pulse-glow 2s infinite" : undefined,
          }}
        />
        <span className="text-xs font-mono capitalize" style={{ color: statusColors[status] }}>
          {status}
        </span>
      </div>
    </div>
  );
}

const tooltipStyle = {
  background: "#0f172a",
  border: "1px solid rgba(100,220,180,0.2)",
  borderRadius: 8,
  fontSize: 12,
  fontFamily: "JetBrains Mono",
};

export default function Dashboard() {
  const [data, setData] = useState(generateData);
  const [live, setLive] = useState(true);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];
        return [
          ...prev.slice(1),
          {
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            vibration: +(last.vibration + (Math.random() - 0.5) * 0.8).toFixed(2),
            temperature: +(last.temperature + (Math.random() - 0.5) * 2).toFixed(1),
            battery: +Math.max(50, last.battery - Math.random() * 0.3).toFixed(1),
            impact: +(Math.random() < 0.12 ? 2 + Math.random() * 3 : Math.random() * 0.3).toFixed(2),
          },
        ];
      });
    }, 2000);
    return () => clearInterval(id);
  }, [live]);

  const latest = data[data.length - 1];

  return (
    <section id="dashboard" className="max-w-6xl mx-auto px-6 py-24">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-12">
        <div>
          <p className="font-mono text-primary text-xs uppercase tracking-[3px] mb-3">
            Interactive Demo
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Sensor Analytics Dashboard
          </h2>
          <p className="text-slate-500 text-sm font-mono mt-2">
            Real-time vibration, temperature, battery & impact monitoring · Mock data
          </p>
        </div>
        <button
          onClick={() => setLive(!live)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-sm font-semibold border transition-colors ${
            live
              ? "bg-green-500/10 border-green-500/30 text-green-400"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: live ? "#22c55e" : "#ef4444",
              animation: live ? "pulse-glow 2s infinite" : undefined,
            }}
          />
          {live ? "LIVE" : "PAUSED"}
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard
          label="Vibration"
          value={latest.vibration}
          unit="mm/s"
          status={getStatus("vibration", latest.vibration)}
          icon={Activity}
        />
        <MetricCard
          label="Temperature"
          value={latest.temperature}
          unit="°C"
          status={getStatus("temperature", latest.temperature)}
          icon={Thermometer}
        />
        <MetricCard
          label="Battery"
          value={latest.battery}
          unit="%"
          status={getStatus("battery", latest.battery)}
          icon={Battery}
        />
        <MetricCard
          label="Impact"
          value={latest.impact}
          unit="g"
          status={getStatus("impact", latest.impact)}
          icon={Zap}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-dark-800/60 backdrop-blur-xl border border-primary/10 rounded-2xl p-6">
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-5">
            Vibration Over Time
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="vibGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64dcb4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#64dcb4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,220,180,0.06)" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "#475569" }}
                stroke="rgba(100,220,180,0.08)"
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#475569" }}
                stroke="rgba(100,220,180,0.08)"
                domain={[0, 6]}
              />
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "#94a3b8" }} />
              <Area
                type="monotone"
                dataKey="vibration"
                stroke="#64dcb4"
                fill="url(#vibGrad)"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-dark-800/60 backdrop-blur-xl border border-primary/10 rounded-2xl p-6">
          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-5">
            Temperature & Impact Events
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,220,180,0.06)" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "#475569" }}
                stroke="rgba(100,220,180,0.08)"
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 10, fill: "#475569" }} stroke="rgba(100,220,180,0.08)" />
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "#94a3b8" }} />
              <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={false} name="Temp °C" />
              <Line type="monotone" dataKey="impact" stroke="#ef4444" strokeWidth={2} dot={false} name="Impact (g)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="text-slate-600 text-xs font-mono text-center mt-5">
        This dashboard uses simulated sensor data to demonstrate real-time visualization capabilities
      </p>
    </section>
  );
}
