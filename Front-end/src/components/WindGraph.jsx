import React, { useEffect, useState} from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { Wind } from "lucide-react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { useTranslation } from "react-i18next";

function WindGraph({ object,reference }) {
  const { t } = useTranslation();
  const [rawData, setRawData] = useState([]);
  const identifiant = object.id;
  useEffect(() => {
    axios.get(`${API_BASE_URL}/wind?id=${identifiant}`).then((response) => {
      setRawData(response.data);
    });
  }, [object]);
  const CustomTooltip = ({ payload, label, active }) => {
    if (active && payload && payload.length) {
      const { wind_speed, timestamp,wind_direction } = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p><strong>{t('components.windGraph.date')}</strong> {timestamp}</p>
          <p><strong>{t('components.windGraph.windSpeed')}</strong> {wind_speed} km/h</p>
          <p><strong>{t('components.windGraph.windDirection')}</strong> {wind_direction}</p>
        </div>
      );
    }

    return null; 
  };
  useEffect(() => {
      if (reference?.current) {
        reference.current.scrollIntoView({ behavior: "smooth" });
      }
    }, [reference]);
  return (
    <div key={object.id} ref={reference} className="bg-white mb-6 p-6 rounded-xl min-w-5xl" style={{width: "100%", height: "400px"}}>
      <div className="flex align-items gap-6">
        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
          <Wind className="text-indigo-600" size={24} />
        </div>
        <h1 className="text-black text-2xl font-bold mb-1  ">{t('components.windGraph.title')}</h1>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width={500}
          height={300}
          data={rawData}
          margin={{
            top: 5,
            right: 30,
            left: 10,
            bottom: 60,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip content={<CustomTooltip/>}/>
          <Legend />
          <Line type="monotone" dataKey="wind_speed" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WindGraph;
